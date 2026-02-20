import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AssessmentsService } from './assessments.service';

@ApiTags('Assessments')
@ApiBearerAuth()
@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  @Post('vendor/:vendorId')
  @ApiOperation({ summary: 'Create new assessment for vendor' })
  create(@Param('vendorId') vendorId: string, @Body() createAssessmentDto: any) {
    // TODO: Get userId from JWT token
    return this.assessmentsService.create(vendorId, createAssessmentDto, 'system');
  }

  @Get('vendor/:vendorId')
  @ApiOperation({ summary: 'Get all assessments for a vendor' })
  findByVendor(@Param('vendorId') vendorId: string) {
    return this.assessmentsService.findByVendor(vendorId);
  }

  @Get('vendor/:vendorId/latest')
  @ApiOperation({ summary: 'Get latest assessment for a vendor' })
  getLatest(@Param('vendorId') vendorId: string) {
    return this.assessmentsService.getLatestAssessment(vendorId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get assessment by ID' })
  findOne(@Param('id') id: string) {
    return this.assessmentsService.findOne(id);
  }

  @Patch(':id/scores')
  @ApiOperation({ summary: 'Update assessment scores' })
  updateScores(@Param('id') id: string, @Body() scoresData: any[]) {
    // TODO: Get userId from JWT token
    return this.assessmentsService.updateScores(id, scoresData, 'system');
  }

  @Patch(':id/submit')
  @ApiOperation({ summary: 'Submit assessment for review' })
  submit(@Param('id') id: string) {
    // TODO: Get userId from JWT token
    return this.assessmentsService.submitAssessment(id, 'system');
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Approve assessment with accreditation decision' })
  approve(
    @Param('id') id: string,
    @Body() approvalDto: { decision: string; remarks?: string },
  ) {
    // TODO: Get userId from JWT token
    return this.assessmentsService.approveAssessment(
      id,
      approvalDto.decision,
      'system',
      approvalDto.remarks,
    );
  }
}
