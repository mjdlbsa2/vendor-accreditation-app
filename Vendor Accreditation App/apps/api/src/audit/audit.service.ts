import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface LogActionInput {
  action: string;
  entityType: string;
  entityId: string;
  userId?: string;
  vendorId?: string;
  certificationId?: string;
  assessmentId?: string;
  changes?: any;
  remarks?: string;
}

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async logAction(input: LogActionInput) {
    try {
      await this.prisma.auditLog.create({
        data: {
          action: input.action,
          entityType: input.entityType,
          entityId: input.entityId,
          userId: input.userId,
          vendorId: input.vendorId,
          certificationId: input.certificationId,
          assessmentId: input.assessmentId,
          changes: input.changes ? JSON.stringify(input.changes) : null,
          remarks: input.remarks,
        },
      });
    } catch (error) {
      console.error('Failed to log audit action:', error);
      // Don't throw error to prevent business logic from failing
    }
  }

  async getVendorAuditLog(vendorId: string) {
    return this.prisma.auditLog.findMany({
      where: { vendorId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAssessmentAuditLog(assessmentId: string) {
    return this.prisma.auditLog.findMany({
      where: { assessmentId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAllAuditLogs(skip = 0, take = 50) {
    return this.prisma.auditLog.findMany({
      skip,
      take,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
