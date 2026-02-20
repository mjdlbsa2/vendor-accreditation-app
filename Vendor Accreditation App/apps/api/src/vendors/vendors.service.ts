import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { VendorStatus } from '@prisma/client';
import { CreateVendorDto, UpdateVendorDto } from './dto/vendor.dto';

@Injectable()
export class VendorsService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
  ) {}

  async create(createVendorDto: CreateVendorDto, userId: string) {
    const vendor = await this.prisma.vendor.create({
      data: {
        ...createVendorDto,
        status: VendorStatus.PENDING,
      },
    });

    await this.auditService.logAction({
      action: 'VENDOR_CREATED',
      entityType: 'VENDOR',
      entityId: vendor.id,
      userId,
      vendorId: vendor.id,
      remarks: `Vendor ${vendor.vendorName} created`,
    });

    return vendor;
  }

  async findAll(status?: VendorStatus, skip = 0, take = 10) {
    return this.prisma.vendor.findMany({
      where: status ? { status } : {},
      skip,
      take,
      include: {
        certifications: true,
        assessments: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.vendor.findUnique({
      where: { id },
      include: {
        certifications: {
          include: {
            documents: true,
          },
        },
        assessments: {
          include: {
            scores: true,
          },
        },
        documents: true,
      },
    });
  }

  async update(id: string, updateVendorDto: UpdateVendorDto, userId: string) {
    const vendor = await this.prisma.vendor.update({
      where: { id },
      data: updateVendorDto,
    });

    await this.auditService.logAction({
      action: 'VENDOR_UPDATED',
      entityType: 'VENDOR',
      entityId: id,
      userId,
      vendorId: id,
      remarks: `Vendor ${vendor.vendorName} updated`,
    });

    return vendor;
  }

  async updateStatus(id: string, status: VendorStatus, userId: string, remarks?: string) {
    const vendor = await this.prisma.vendor.update({
      where: { id },
      data: { status },
    });

    await this.auditService.logAction({
      action: 'VENDOR_STATUS_CHANGED',
      entityType: 'VENDOR',
      entityId: id,
      userId,
      vendorId: id,
      remarks: remarks || `Vendor status changed to ${status}`,
    });

    return vendor;
  }

  async remove(id: string, userId: string) {
    await this.auditService.logAction({
      action: 'VENDOR_DELETED',
      entityType: 'VENDOR',
      entityId: id,
      userId,
      vendorId: id,
      remarks: 'Vendor deleted',
    });

    return this.prisma.vendor.delete({
      where: { id },
    });
  }

  async getVendorStats() {
    const totalVendors = await this.prisma.vendor.count();
    const byStatus = await this.prisma.vendor.groupBy({
      by: ['status'],
      _count: true,
    });

    return {
      totalVendors,
      byStatus,
    };
  }
}
