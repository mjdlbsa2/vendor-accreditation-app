import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DocumentsService } from './documents.service';
import { DocumentType } from '@prisma/client';

@ApiTags('Documents')
@ApiBearerAuth()
@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload a document' })
  upload(@Body() uploadData: any) {
    // TODO: Get userId from JWT token
    return this.documentsService.uploadDocument(uploadData, 'system');
  }

  @Get('vendor/:vendorId')
  @ApiOperation({ summary: 'Get all documents for a vendor' })
  findByVendor(@Param('vendorId') vendorId: string) {
    return this.documentsService.findByVendor(vendorId);
  }

  @Get('certification/:certificationId')
  @ApiOperation({ summary: 'Get all documents for a certification' })
  findByCertification(@Param('certificationId') certificationId: string) {
    return this.documentsService.findByCertification(certificationId);
  }

  @Get('assessment/:assessmentId')
  @ApiOperation({ summary: 'Get all documents for an assessment' })
  findByAssessment(@Param('assessmentId') assessmentId: string) {
    return this.documentsService.findByAssessment(assessmentId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get document by ID' })
  findOne(@Param('id') id: string) {
    return this.documentsService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete document' })
  remove(@Param('id') id: string) {
    // TODO: Get userId from JWT token
    return this.documentsService.remove(id, 'system');
  }

  @Get('expiring/check')
  @ApiOperation({ summary: 'Check for expiring documents' })
  checkExpiring() {
    return this.documentsService.getExpiringDocuments();
  }

  @Get('type/:documentType')
  @ApiOperation({ summary: 'Get documents by type' })
  getByType(@Param('documentType') documentType: DocumentType) {
    return this.documentsService.getDocumentsByType(documentType);
  }
}
