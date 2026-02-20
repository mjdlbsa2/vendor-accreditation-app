import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { VendorsModule } from './vendors/vendors.module';
import { CertificationsModule } from './certifications/certifications.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { DocumentsModule } from './documents/documents.module';
import { ScoringModule } from './scoring/scoring.module';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '../../.env',
    }),
    PrismaModule,
    AuthModule,
    VendorsModule,
    CertificationsModule,
    AssessmentsModule,
    DocumentsModule,
    ScoringModule,
    AuditModule,
  ],
})
export class AppModule {}
