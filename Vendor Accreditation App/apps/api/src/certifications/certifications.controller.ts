import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CertificationsService } from './certifications.service';

@ApiTags('Certifications')
@ApiBearerAuth()
@Controller('certifications')
export class CertificationsController {
  constructor(private readonly certificationsService: CertificationsService) {}

  @Post('vendor/:vendorId')
  @ApiOperation({ summary: 'Add certification to vendor' })
  create(@Param('vendorId') vendorId: string, @Body() createCertificationDto: any) {
    // TODO: Get userId from JWT token
    return this.certificationsService.create(vendorId, createCertificationDto, 'system');
  }

  @Get('vendor/:vendorId')
  @ApiOperation({ summary: 'Get all certifications for a vendor' })
  findByVendor(@Param('vendorId') vendorId: string) {
    return this.certificationsService.findByVendor(vendorId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get certification by ID' })
  findOne(@Param('id') id: string) {
    return this.certificationsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update certification' })
  update(@Param('id') id: string, @Body() updateCertificationDto: any) {
    // TODO: Get userId from JWT token
    return this.certificationsService.update(id, updateCertificationDto, 'system');
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete certification' })
  remove(@Param('id') id: string) {
    // TODO: Get userId from JWT token
    return this.certificationsService.remove(id, 'system');
  }

  @Get('expiring/check')
  @ApiOperation({ summary: 'Check for expiring certifications' })
  checkExpiring() {
    return this.certificationsService.checkExpiringCertifications();
  }
}
