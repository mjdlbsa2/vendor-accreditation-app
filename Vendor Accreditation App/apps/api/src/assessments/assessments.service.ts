import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { ScoringService } from '../scoring/scoring.service';
import { AssessmentStatus } from '@prisma/client';

@Injectable()
export class AssessmentsService {
  constructor(
    private prisma: PrismaService,
    private auditService: AuditService,
    private scoringService: ScoringService,
  ) {}

  async create(vendorId: string, createAssessmentDto: any, userId: string) {
    const assessment = await this.prisma.assessment.create({
      data: {
        vendorId,
        createdBy: userId,
        status: AssessmentStatus.DRAFT,
        ...createAssessmentDto,
      },
    });

    await this.auditService.logAction({
      action: 'ASSESSMENT_CREATED',
      entityType: 'ASSESSMENT',
      entityId: assessment.id,
      userId,
      vendorId,
      assessmentId: assessment.id,
      remarks: `${createAssessmentDto.assessmentType || 'Initial'} assessment created`,
    });

    return assessment;
  }

  async findByVendor(vendorId: string) {
    return this.prisma.assessment.findMany({
      where: { vendorId },
      include: {
        scores: {
          include: { criteria: true },
        },
        createdByUser: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.assessment.findUnique({
      where: { id },
      include: {
        vendor: true,
        scores: {
          include: { criteria: true },
        },
        createdByUser: {
          select: { id: true, name: true, email: true },
        },
        documents: true,
      },
    });
  }

  async updateScores(assessmentId: string, scoresData: any[], userId: string) {
    // Delete existing scores
    await this.prisma.assessmentScore.deleteMany({
      where: { assessmentId },
    });

    // Create new scores
    const scores = await Promise.all(
      scoresData.map((score) =>
        this.prisma.assessmentScore.create({
          data: {
            assessmentId,
            criteriaId: score.criteriaId,
            score: score.score,
            maxScore: score.maxScore,
            remarks: score.remarks,
          },
          include: { criteria: true },
        }),
      ),
    );

    // Calculate total score
    const totalScore = await this.scoringService.calculateAssessmentScore(assessmentId);

    // Update assessment
    const assessment = await this.prisma.assessment.update({
      where: { id: assessmentId },
      data: { totalScore },
      include: { scores: { include: { criteria: true } } },
    });

    await this.auditService.logAction({
      action: 'ASSESSMENT_SCORES_UPDATED',
      entityType: 'ASSESSMENT',
      entityId: assessmentId,
      userId,
      assessmentId,
      remarks: `Assessment scores updated, total score: ${totalScore}`,
    });

    return assessment;
  }

  async submitAssessment(assessmentId: string, userId: string) {
    const assessment = await this.prisma.assessment.update({
      where: { id: assessmentId },
      data: { status: AssessmentStatus.SUBMITTED },
    });

    await this.auditService.logAction({
      action: 'ASSESSMENT_SUBMITTED',
      entityType: 'ASSESSMENT',
      entityId: assessmentId,
      userId,
      assessmentId,
      remarks: 'Assessment submitted for review',
    });

    return assessment;
  }

  async approveAssessment(assessmentId: string, decision: string, userId: string, remarks?: string) {
    const assessment = await this.prisma.assessment.update({
      where: { id: assessmentId },
      data: {
        status: AssessmentStatus.APPROVED,
        accreditationDecision: decision as any,
        remarks,
      },
    });

    await this.auditService.logAction({
      action: 'ASSESSMENT_APPROVED',
      entityType: 'ASSESSMENT',
      entityId: assessmentId,
      userId,
      assessmentId,
      remarks: `Assessment approved with decision: ${decision}`,
    });

    return assessment;
  }

  async getLatestAssessment(vendorId: string) {
    return this.prisma.assessment.findFirst({
      where: { vendorId },
      include: {
        scores: { include: { criteria: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
