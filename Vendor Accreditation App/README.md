# Vendor Accreditation App

A comprehensive vendor accreditation and compliance management system for evaluating and managing vendor credentials, certifications, assessments, and compliance documentation.

## Features

- **Vendor Management**: Create and manage vendor profiles with detailed information
- **Certification Tracking**: Track vendor certifications, credentials, and renewal dates
- **Accreditation Assessment**: Comprehensive vendor assessment with weighted scoring criteria
  - Operational capability assessment
  - Compliance status evaluation
  - Financial health analysis
  - Quality and safety standards
  - Customer references and performance history
- **Document Management**: Upload, track, and manage compliance and certification documents
- **Audit Trail**: Complete history of all vendor changes and accreditations
- **Role-Based Access**: Admin, Accreditor, and Viewer roles with appropriate permissions
- **Reporting**: Generate accreditation reports and compliance summaries

## Tech Stack

- **Frontend**: Next.js 15 (App Router, TypeScript), Tailwind CSS, shadcn/ui
- **Backend**: NestJS (REST API), Zod validation
- **Database**: PostgreSQL with Prisma ORM
- **Deployment**: Docker Compose

## Project Structure

```
vendor-accreditation-app/
├── apps/
│   ├── api/              # NestJS backend API
│   │   ├── src/
│   │   │   ├── vendors/           # Vendor management module
│   │   │   ├── certifications/    # Certification tracking module
│   │   │   ├── assessments/       # Accreditation assessment module
│   │   │   ├── documents/         # Document management module
│   │   │   ├── scoring/           # Scoring engine module
│   │   │   ├── audit/             # Audit trail module
│   │   │   └── auth/              # Authentication module
│   │   └── prisma/
│   │       └── schema.prisma
│   └── web/              # Next.js frontend
│       └── src/
│           ├── app/
│           ├── components/
│           └── lib/
├── packages/
│   ├── types/            # Shared TypeScript types and Zod schemas
│   └── config/           # Shared configuration
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ or Docker
- PostgreSQL 14+ (if running locally)
- Git

### Quick Start with Docker

1. Clone and navigate to the project:
```bash
cd vendor-accreditation-app
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Start all services:
```bash
npm run dev
# or
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:3001
- API Documentation: http://localhost:3001/api

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npm run prisma:migrate
npm run seed
```

3. Start services individually:
```bash
# Terminal 1 - API
npm run dev:api

# Terminal 2 - Web
npm run dev:web
```

## Core Modules

### Vendors Module
Manages vendor profiles including:
- Basic vendor information
- Contact details
- Business classification
- Location data

### Certifications Module
Track vendor certifications:
- Certification type and issuer
- Issue and expiration dates
- Renewal history
- Document attachments

### Assessments Module
Comprehensive vendor evaluation:
- Multi-criteria assessment framework
- Weighted scoring system
- Assessment history
- Result documentation

### Documents Module
Manage compliance documents:
- Document upload and storage
- Version control
- Expiration tracking
- Audit access logs

### Scoring Module
Intelligent scoring engine:
- Weighted criterion evaluation
- Dynamic score calculations
- Benchmark comparisons
- Accreditation decisions

## API Endpoints

### Vendors
- `POST /api/vendors` - Create vendor
- `GET /api/vendors` - List vendors
- `GET /api/vendors/:id` - Get vendor details
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

### Assessments
- `POST /api/assessments` - Create assessment
- `GET /api/assessments` - List assessments
- `GET /api/assessments/:id` - Get assessment details
- `PUT /api/assessments/:id` - Update assessment
- `POST /api/assessments/:id/submit` - Submit for approval

### Certifications
- `POST /api/certifications` - Add certification
- `GET /api/certifications` - List certifications
- `PUT /api/certifications/:id` - Update certification

### Documents
- `POST /api/documents/upload` - Upload document
- `GET /api/documents` - List documents
- `DELETE /api/documents/:id` - Delete document

## Database Schema

Key entities:
- **Vendor**: Core vendor information
- **Certification**: Vendor certifications and credentials
- **Assessment**: Accreditation assessments with scoring
- **AccreditationCriteria**: Predefined assessment criteria with weights
- **Document**: Uploaded compliance and certification documents
- **AuditLog**: Complete audit trail of changes

## Development

### Available Scripts

```bash
npm run dev              # Start all services with Docker
npm run dev:api         # Start API in development mode
npm run dev:web         # Start frontend in development mode
npm run build           # Build API and frontend for production
npm run prisma:migrate  # Run database migrations
npm run seed            # Seed database with initial data
```

### Creating New Features

1. Define types in `packages/types`
2. Create database schema in `apps/api/prisma/schema.prisma`
3. Implement backend API in `apps/api/src`
4. Create frontend components in `apps/web/src/components`
5. Add pages/routes in `apps/web/src/app`

## Deployment

### Production Checklist

- [ ] Update `.env` with production values
- [ ] Run migrations: `npm run prisma:migrate`
- [ ] Build both apps: `npm run build`
- [ ] Configure reverse proxy (nginx)
- [ ] Set up SSL certificates
- [ ] Configure backup strategy for PostgreSQL
- [ ] Set up monitoring and logging

### Docker Deployment

```bash
docker-compose -f docker-compose.yml up -d
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - Concepcion Industrial Corporation

## Support

For questions or issues, contact the development team.
