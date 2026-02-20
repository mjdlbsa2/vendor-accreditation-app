import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { DocumentType } from '@prisma/client';

@Injectable()
export class DocumentsService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async uploadDocument(uploadData: any, userId: string) {
    const document = await this.prisma.document.create({
      data: {
        fileName: uploadData.fileName,
        fileUrl: uploadData.fileUrl,
        fileSize: uploadData.fileSize,
        fileType: uploadData.fileType,
        documentType: uploadData.documentType,
        vendorId: uploadData.vendorId,
        certificationId: uploadData.certificationId,
        assessmentId: uploadData.assessmentId,
        expiryDate: uploadData.expiryDate,
        uploadedBy: userId,
      },
    });

    await this.auditService.logAction({
      action: 'DOCUMENT_UPLOADED',
      entityType: 'DOCUMENT',
      entityId: document.id,
      userId,
      vendorId: uploadData.vendorId,
      certificationId: uploadData.certificationId,
      assessmentId: uploadData.assessmentId,
      remarks: `Document ${uploadData.fileName} uploaded`,
    });

    return document;
  }

  async findByVendor(vendorId: string) {
    return this.prisma.document.findMany({
      where: { vendorId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findByCertification(certificationId: string) {
    return this.prisma.document.findMany({
      where: { certificationId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findByAssessment(assessmentId: string) {
    return this.prisma.document.findMany({
      where: { assessmentId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.document.findUnique({
      where: { id },
    });
  }

  async remove(id: string, userId: string) {
    const document = await this.prisma.document.findUnique({
      where: { id },
    });

    await this.prisma.document.delete({ where: { id } });

    await this.auditService.logAction({
      action: 'DOCUMENT_DELETED',
      entityType: 'DOCUMENT',
      entityId: id,
      userId,
      vendorId: document?.vendorId,
      certificationId: document?.certificationId,
      assessmentId: document?.assessmentId,
      remarks: `Document ${document?.fileName} deleted`,
    });

    return document;
  }

  async getExpiringDocuments(daysThreshold = 30) {
    const date = new Date();
    date.setDate(date.getDate() + daysThreshold);

    return this.prisma.document.findMany({
      where: {
        expiryDate: {
          lte: date,
          gte: new Date(),
        },
      },
      include: {
        vendor: true,
        certification: true,
      },
    });
  }

  async getDocumentsByType(documentType: DocumentType) {
    return this.prisma.document.findMany({
      where: { documentType },
      include: {
        vendor: true,
        certification: true,
      },
    });
  }
}
