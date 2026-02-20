# Vendor Accreditation App - Quick Start Guide

## Overview

You've successfully created a comprehensive **Vendor Accreditation and Compliance Management System** with a modern tech stack. This guide will help you get it running quickly.

## Technology Stack

- **Frontend**: Next.js 15 (React 19) with TypeScript
- **Backend**: NestJS with REST API
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS
- **Container**: Docker & Docker Compose

## Project Structure

```
vendor-accreditation-app/
├── apps/
│   ├── api/              # NestJS backend
│   └── web/              # Next.js frontend
├── packages/
│   ├── types/            # Shared TypeScript types
│   └── config/           # Shared configuration
├── docker-compose.yml
└── README.md
```

## Option 1: Quick Start with Docker (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Git

### Steps

1. **Navigate to project directory**:
   ```bash
   cd "CMIP 2026/Vendor Accreditation App"
   ```

2. **Copy environment variables**:
   ```bash
   cp .env.example .env
   ```

3. **Start all services**:
   ```bash
   docker-compose up
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - API: http://localhost:3001
   - API Docs: http://localhost:3001/api

---

## Option 2: Local Development

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+ running locally
- npm or yarn

### Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Setup environment**:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your local PostgreSQL connection details:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/vendor_accreditation
   ```

3. **Setup database**:
   ```bash
   npm run prisma:migrate
   npm run prisma:generate
   npm run seed
   ```

4. **Start services in separate terminals**:

   **Terminal 1 - API Server**:
   ```bash
   npm run dev:api
   ```

   **Terminal 2 - Web Server**:
   ```bash
   npm run dev:web
   ```

5. **Access the application**:
   - Frontend: http://localhost:3000
   - API: http://localhost:3001

---

## Key Features Implemented

### 1. **Vendor Management**
- Create and manage vendor profiles
- Track vendor details (contact, location, business info)
- Update vendor status (PENDING, UNDER_EVALUATION, ACCREDITED, etc.)
- View vendor accreditation history

**API Endpoints**:
- `POST /api/vendors` - Create vendor
- `GET /api/vendors` - List vendors
- `GET /api/vendors/:id` - Get vendor details
- `PUT /api/vendors/:id` - Update vendor
- `PATCH /api/vendors/:id/status` - Update status

### 2. **Certification Tracking**
- Track vendor certifications (ISO, safety, quality certifications)
- Manage certification dates (issue, expiry)
- Automatic expiry notifications
- Document attachment support

**API Endpoints**:
- `POST /api/certifications/vendor/:vendorId` - Add certification
- `GET /api/certifications/vendor/:vendorId` - Get vendor certifications
- `PATCH /api/certifications/:id` - Update certification
- `GET /api/certifications/expiring/check` - Check expiring certs

### 3. **Assessment & Scoring**
- Create comprehensive vendor assessments
- Multi-criteria evaluation framework:
  - Operational Capability
  - Compliance Status
  - Financial Health
  - Quality & Safety
  - Customer References
- Weighted scoring system
- Automatic score calculation
- Accreditation decisions (ACCREDITED, CONDITIONALLY_ACCREDITED, DENIED)

**API Endpoints**:
- `POST /api/assessments/vendor/:vendorId` - Create assessment
- `GET /api/assessments/vendor/:vendorId` - Get vendor assessments
- `PATCH /api/assessments/:id/scores` - Update scores
- `PATCH /api/assessments/:id/submit` - Submit for review
- `PATCH /api/assessments/:id/approve` - Approve with decision

### 4. **Document Management**
- Upload and manage compliance documents
- Track document types (certifications, licenses, audit reports, etc.)
- Expiry date tracking
- Version control
- Quick access from vendor/assessment/certification pages

**API Endpoints**:
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/vendor/:vendorId` - Get vendor documents
- `DELETE /api/documents/:id` - Delete document

### 5. **Audit Trail**
- Complete audit log of all actions
- Track who made changes and when
- Link changes to vendors, assessments, certifications
- Compliance and accountability tracking

### 6. **User Authentication & Authorization**
- User registration and login
- JWT-based authentication
- Role-based access (ADMIN, ACCREDITOR, VIEWER)
- User profile management

---

## Database Schema

### Key Entities

1. **Vendor** - Core vendor information
2. **Certification** - Vendor certifications and credentials
3. **Assessment** - Accreditation assessments and scoring
4. **AccreditationCriteria** - Evaluation criteria with weights
5. **AssessmentScore** - Individual criterion scores
6. **Document** - Uploaded compliance/certification documents
7. **User** - System users with roles
8. **AuditLog** - Complete audit trail

---

## Sample Workflow

### 1. Create a Vendor
```bash
POST /api/vendors
{
  "vendorCode": "VENDOR001",
  "vendorName": "ABC Logistics",
  "businessType": "3PL Provider",
  "contactEmail": "contact@abc-logistics.com"
}
```

### 2. Add Certifications
```bash
POST /api/certifications/vendor/{vendorId}
{
  "certificationName": "ISO 9001",
  "issuingBody": "DNV GL",
  "issueDate": "2023-01-15",
  "expiryDate": "2026-01-15"
}
```

### 3. Create Assessment
```bash
POST /api/assessments/vendor/{vendorId}
{
  "assessmentType": "INITIAL"
}
```

### 4. Score Assessment
```bash
PATCH /api/assessments/{assessmentId}/scores
[
  {
    "criteriaId": "criteria-1",
    "score": 90,
    "maxScore": 100,
    "remarks": "Excellent operational performance"
  }
]
```

### 5. Submit & Approve
```bash
PATCH /api/assessments/{assessmentId}/submit

PATCH /api/assessments/{assessmentId}/approve
{
  "decision": "ACCREDITED",
  "remarks": "All criteria passed"
}
```

---

## Customization Guide

### Add Custom Scoring Criteria

Edit `apps/api/prisma/schema.prisma` to modify scoring criteria, then:

1. Create a migration:
   ```bash
   npm run prisma:migrate
   ```

2. Seed database with new criteria (see `prisma/seed.ts`)

3. Update AssessmentService scoring logic

### Add Custom Dashboard Pages

Create new pages in `apps/web/src/app/`:
- `/dashboard` - Main dashboard
- `/vendors` - Vendor listing
- `/vendors/[id]` - Vendor details
- `/assessments` - Assessment management

### Add Role-Based Features

1. Define roles in `Prisma.schema` (already done: ADMIN, ACCREDITOR, VIEWER)
2. Create role guards in NestJS API
3. Implement frontend checks using user role

---

## Useful Commands

```bash
# Install dependencies
npm install

# Run database migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed

# Start API server
npm run dev:api

# Start frontend
npm run dev:web

# Start all with Docker
npm run dev

# Build for production
npm run build

# View database with Prisma Studio
cd apps/api && npx prisma studio
```

---

## Troubleshooting

### Port Already in Use
```bash
# Change ports in docker-compose.yml or .env
FRONTEND_PORT=3001  # frontend
API_PORT=3002       # api
```

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify database name exists

### API Not Responding
- Check if port 3001 is accessible  
- Verify API container is running: `docker-compose logs api`
- Check for startup errors in logs

### Frontend Not Loading
- Clear browser cache
- Check if Next.js dev server is running
- Verify NEXT_PUBLIC_API_URL in .env

---

## Next Steps

1. **Create admin user** - Set up your first admin account
2. **Configure criteria** - Customize accreditation criteria for your organization
3. **Upload documents** - Set up document management
4. **Create assessments** - Start evaluating vendors
5. **Generate reports** - Configure reporting for management reviews

---

## Support & Resources

- **API Documentation**: http://localhost:3001/api (Swagger)
- **Prisma Documentation**: https://www.prisma.io/docs
- **Next.js Documentation**: https://nextjs.org/docs
- **NestJS Documentation**: https://docs.nestjs.com

---

## License

Proprietary - Concepcion Industrial Corporation

---

**Happy vendor accrediting! 🎯**
