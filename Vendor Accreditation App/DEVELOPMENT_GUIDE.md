# Development Guide - Vendor Accreditation App

## Architecture Overview

This is a **modern monorepo architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP/REST
┌──────────────────────▼──────────────────────────────────┐
│              Next.js Frontend (Port 3000)               │
│  ├─ Pages & Routes    (/app)                           │
│  ├─ Components        (/components)                     │
│  └─ API Client        (/lib/api.ts)                     │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP/REST (Port 3001)
┌──────────────────────▼──────────────────────────────────┐
│            NestJS Backend API (Port 3001)               │
│  ├─ Controllers       (Handle HTTP requests)            │
│  ├─ Services         (Business logic)                   │
│  ├─ Modules          (Feature organization)            │
│  └─ Guards/Pipes     (Middleware & validation)          │
└──────────────────────┬──────────────────────────────────┘
                       │ Prisma ORM
┌──────────────────────▼──────────────────────────────────┐
│           PostgreSQL Database (Port 5432)               │
│  ├─ Vendors          (Vendor profiles)                  │
│  ├─ Assessments      (Vendor evaluations)               │
│  ├─ Certifications   (Credentials)                      │
│  ├─ Documents        (File metadata)                    │
│  └─ AuditLogs        (Change tracking)                  │
└──────────────────────────────────────────────────────────┘
```

---

## Adding a New Feature: Step-by-Step

### Example: Adding a Vendor Review System

#### Step 1: Update Database Schema

**File**: `apps/api/prisma/schema.prisma`

```prisma
model VendorReview {
  id              String @id @default(cuid())
  vendorId        String
  vendor          Vendor @relation(fields: [vendorId], references: [id], onDelete: Cascade)
  
  reviewerName    String
  rating          Int    @db.SmallInt // 1-5
  comment         String
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@map("vendor_reviews")
}

// Add to Vendor model:
model Vendor {
  // ... existing fields ...
  reviews         VendorReview[]
}
```

#### Step 2: Create Database Migration

```bash
cd apps/api
npx prisma migrate dev --name add_vendor_reviews
```

#### Step 3: Create NestJS Module Structure

**File**: `apps/api/src/reviews/reviews.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [PrismaModule, AuditModule],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
```

#### Step 4: Implement Service Layer

**File**: `apps/api/src/reviews/reviews.service.ts`

```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class ReviewsService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async create(vendorId: string, reviewData: any, userId: string) {
    const review = await this.prisma.vendorReview.create({
      data: {
        vendorId,
        ...reviewData,
      },
    });

    await this.auditService.logAction({
      action: 'REVIEW_CREATED',
      entityType: 'REVIEW',
      entityId: review.id,
      userId,
      vendorId,
      remarks: `Review added: ${reviewData.rating}/5 stars`,
    });

    return review;
  }

  async findByVendor(vendorId: string) {
    return this.prisma.vendorReview.findMany({
      where: { vendorId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAverageRating(vendorId: string) {
    const reviews = await this.findByVendor(vendorId);
    if (reviews.length === 0) return null;
    
    const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    return average;
  }
}
```

#### Step 5: Implement Controller

**File**: `apps/api/src/reviews/reviews.controller.ts`

```typescript
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post('vendor/:vendorId')
  @ApiOperation({ summary: 'Add a review for vendor' })
  create(
    @Param('vendorId') vendorId: string,
    @Body() reviewData: any,
  ) {
    return this.reviewsService.create(vendorId, reviewData, 'system');
  }

  @Get('vendor/:vendorId')
  @ApiOperation({ summary: 'Get all reviews for vendor' })
  findByVendor(@Param('vendorId') vendorId: string) {
    return this.reviewsService.findByVendor(vendorId);
  }

  @Get('vendor/:vendorId/average-rating')
  @ApiOperation({ summary: 'Get average rating for vendor' })
  getAverageRating(@Param('vendorId') vendorId: string) {
    return this.reviewsService.getAverageRating(vendorId);
  }
}
```

#### Step 6: Add Module to App

**File**: `apps/api/src/app.module.ts`

```typescript
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [
    // ... other modules ...
    ReviewsModule,
  ],
})
export class AppModule {}
```

#### Step 7: Add Frontend Components

**File**: `apps/web/src/components/VendorReview.tsx`

```typescript
'use client';

import { useState } from 'react';
import { useAPI } from '@/lib/api'; // Create this hook

export function VendorReview({ vendorId }: { vendorId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Call API to create review
      // await api.reviews.create(vendorId, { rating, comment });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="font-semibold mb-4">Add Review</h3>
      
      <div className="mb-4">
        <label className="form-label">Rating</label>
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="form-input">
          <option value={5}>5 - Excellent</option>
          <option value={4}>4 - Good</option>
          <option value={3}>3 - Fair</option>
          <option value={2}>2 - Poor</option>
          <option value={1}>1 - Very Poor</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="form-label">Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="form-input"
          rows={4}
        />
      </div>

      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
```

---

## Code Organization Best Practices

### Backend Module Structure

Each module should follow this pattern:

```
module-name/
├── module-name.module.ts      # Module definition
├── module-name.controller.ts  # HTTP endpoints
├── module-name.service.ts     # Business logic
├── dto/
│   ├── create-entity.dto.ts   # Input validation
│   └── update-entity.dto.ts
├── entities/
│   └── entity.entity.ts       # Type definitions
└── specs/
    └── module-name.service.spec.ts  # Unit tests
```

### Service Layer Pattern

Always follow the three-layer pattern:

```
HTTP Request
    ↓
Controller (handles HTTP)
    ↓
Service (business logic)
    ↓
Prisma (database)
    ↓
Response
```

### Error Handling

```typescript
import { BadRequestException, InternalServerErrorException } from '@nestjs/common';

// Always validate inputs
if (!vendorId) {
  throw new BadRequestException('Vendor ID is required');
}

// Wrap database errors
try {
  const vendor = await this.prisma.vendor.findUnique({ where: { id: vendorId } });
  if (!vendor) {
    throw new BadRequestException('Vendor not found');
  }
} catch (error) {
  throw new InternalServerErrorException('Failed to fetch vendor');
}
```

---

## Adding Custom Scoring Criteria

### Update Configuration

**File**: `packages/config/src/index.ts`

```typescript
export const DEFAULT_CRITERIA = [
  // ... existing criteria ...
  {
    name: 'Innovation Index',
    category: 'Operational',
    weight: 10,
    maxScore: 100,
    minPassingScore: 50,
    description: 'Investment in R&D and innovation',
  },
];
```

### Seed Database

**File**: `apps/api/prisma/seed.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import { DEFAULT_CRITERIA } from '@vendor-accreditation/config';

const prisma = new PrismaClient();

async function main() {
  for (const criteria of DEFAULT_CRITERIA) {
    await prisma.accreditationCriteria.upsert({
      where: { criteriaName: criteria.name },
      update: {},
      create: criteria as any,
    });
  }
}

main();
```

Run seed:
```bash
npm run seed
```

---

## Frontend Page Creation Template

**Example**: `apps/web/src/app/vendors/page.tsx`

```typescript
'use client';

import { useState, useEffect } from 'react';
import { vendorsAPI } from '@/lib/api';

export default function VendorsPage() {
  const [vendors, setVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    try {
      setLoading(true);
      const response = await vendorsAPI.getAll();
      setVendors(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load vendors');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="card">
      <h1 className="text-2xl font-bold mb-4">Vendors</h1>
      
      <table className="table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor) => (
            <tr key={vendor.id}>
              <td>{vendor.vendorCode}</td>
              <td>{vendor.vendorName}</td>
              <td>
                <span className={`badge badge-${vendor.status.toLowerCase()}`}>
                  {vendor.status}
                </span>
              </td>
              <td>
                <a href={`/vendors/${vendor.id}`} className="btn btn-primary">
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## Testing

### Backend Unit Test Example

**File**: `apps/api/src/vendors/vendors.service.spec.ts`

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { VendorsService } from './vendors.service';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

describe('VendorsService', () => {
  let service: VendorsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VendorsService,
        { provide: PrismaService, useValue: {} },
        { provide: AuditService, useValue: {} },
      ],
    }).compile();

    service = module.get<VendorsService>(VendorsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should create a vendor', async () => {
    // Test implementation
  });
});
```

---

## Deployment Considerations

### Environment-Specific Configuration

**.env.production**
```
DATABASE_URL=postgresql://produser:password@prod-db:5432/vendor_accreditation
JWT_SECRET=<strong-secret-key>
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.example.com
```

### Docker Multi-Stage Build

Already configured in `apps/api/Dockerfile` for optimized production builds.

### Database Backups

```bash
# Backup PostgreSQL
docker exec vendor_accreditation_db pg_dump -U vendor_user vendor_accreditation > backup.sql

# Restore
docker exec -i vendor_accreditation_db psql -U vendor_user vendor_accreditation < backup.sql
```

---

## Performance Optimization Tips

1. **Database Indexes**: Add indexes for frequently queried fields
   ```prisma
   @@index([vendorId])
   @@index([status])
   ```

2. **Pagination**: Always implement pagination for large datasets
   ```typescript
   // Use skip & take in queries
   findMany({ skip: 0, take: 10 })
   ```

3. **Caching**: Consider adding Redis for frequently accessed data
   ```typescript
   // Cache vendor stats
   const stats = await cache.getOrSet('vendor:stats', () => 
     this.vendorsService.getVendorStats()
   );
   ```

4. **API Response Optimization**: Use select() to return only needed fields
   ```typescript
   vendor: {
     select: {
       id: true,
       vendorName: true,
       status: true,
       // Exclude large fields
     }
   }
   ```

---

## Common Development Tasks

### Generate Prisma Client
```bash
cd apps/api
npx prisma generate
```

### View Database with Prisma Studio
```bash
cd apps/api
npx prisma studio
```

### Generate Migration
```bash
cd apps/api
npx prisma migrate dev --name <migration-name>
```

### Run Tests
```bash
npm test
npm test:watch
npm test:cov
```

### Lint & Format
```bash
npm run lint
npm run format
```

---

## Debugging

### Backend Debugging

1. **Enable Debug Logging** in `main.ts`:
```typescript
if (process.env.DEBUG) {
  Logger.debug('Starting application...');
}
```

2. **Check Prisma Queries**:
```typescript
// Set DATABASE_LOG=query,warn,error in .env
```

3. **VS Code Debugger** (.vscode/launch.json):
```json
{
  "type": "node",
  "request": "launch",
  "program": "${workspaceFolder}/apps/api/dist/main.js",
  "restart": true,
  "console": "integratedTerminal",
  "internalConsoleOptions": "neverOpen"
}
```

### Frontend Debugging

- Use React Developer Tools browser extension
- Check network tab in Chrome DevTools
- Enable Next.js debug: `NODE_OPTIONS='--inspect-brk' npm run dev:web`

---

## Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Happy developing! 🚀
