import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { CertificationStatus } from '@prisma/client';

@Injectable()
export class CertificationsService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async create(vendorId: string, createCertificationDto: any, userId: string) {
    const certification = await this.prisma.certification.create({
      data: {
        vendorId,
        ...createCertificationDto,
      },
    });

    await this.auditService.logAction({
      action: 'CERTIFICATION_ADDED',
      entityType: 'CERTIFICATION',
      entityId: certification.id,
      userId,
      vendorId,
      certificationId: certification.id,
      remarks: `Certification ${certification.certificationName} added`,
    });

    return certification;
  }

  async findByVendor(vendorId: string) {
    return this.prisma.certification.findMany({
      where: { vendorId },
      include: { documents: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.certification.findUnique({
      where: { id },
      include: { documents: true },
    });
  }

  async update(id: string, updateCertificationDto: any, userId: string) {
    const certification = await this.prisma.certification.update({
      where: { id },
      data: updateCertificationDto,
    });

    await this.auditService.logAction({
      action: 'CERTIFICATION_UPDATED',
      entityType: 'CERTIFICATION',
      entityId: id,
      userId,
      certificationId: id,
      remarks: `Certification updated`,
    });

    return certification;
  }

  async remove(id: string, userId: string) {
    const certification = await this.prisma.certification.findUnique({
      where: { id },
    });

    await this.prisma.certification.delete({ where: { id } });

    await this.auditService.logAction({
      action: 'CERTIFICATION_DELETED',
      entityType: 'CERTIFICATION',
      entityId: id,
      userId,
      vendorId: certification?.vendorId,
      certificationId: id,
      remarks: 'Certification deleted',
    });

    return certification;
  }

  async checkExpiringCertifications(daysThreshold = 30) {
    const date = new Date();
    date.setDate(date.getDate() + daysThreshold);

    return this.prisma.certification.findMany({
      where: {
        expiryDate: {
          lte: date,
          gte: new Date(),
        },
        status: CertificationStatus.VALID,
      },
      include: { vendor: true },
    });
  }
}
