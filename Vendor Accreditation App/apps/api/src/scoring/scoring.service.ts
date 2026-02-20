import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class ScoringService {
  constructor(private prisma: PrismaService) {}

  /**
   * Calculate weighted assessment score based on criteria weights and individual scores
   */
  async calculateAssessmentScore(assessmentId: string): Promise<Decimal> {
    const scores = await this.prisma.assessmentScore.findMany({
      where: { assessmentId },
      include: { criteria: true },
    });

    if (scores.length === 0) {
      return new Decimal(0);
    }

    let totalWeightedScore = new Decimal(0);
    let totalWeight = new Decimal(0);

    for (const score of scores) {
      const criteria = score.criteria;
      // Normalize score to percentage based on max score
      const scorePercentage = new Decimal(score.score).dividedBy(new Decimal(score.maxScore)).times(100);
      const weight = new Decimal(criteria.weight);

      // Add weighted score
      totalWeightedScore = totalWeightedScore.plus(scorePercentage.times(weight).dividedBy(100));
      totalWeight = totalWeight.plus(weight);
    }

    // Calculate final score as weighted average
    if (totalWeight.equals(0)) {
      return new Decimal(0);
    }

    const finalScore = totalWeightedScore.dividedBy(totalWeight).times(100);
    return finalScore.toDecimalPlaces(2);
  }

  /**
   * Get scoring breakdown for an assessment
   */
  async getAssessmentScoringBreakdown(assessmentId: string) {
    const scores = await this.prisma.assessmentScore.findMany({
      where: { assessmentId },
      include: { criteria: true },
    });

    const breakdown = scores.map((score) => ({
      criteriaId: score.criteriaId,
      criteriaName: score.criteria.criteriaName,
      category: score.criteria.category,
      score: score.score,
      maxScore: score.maxScore,
      weight: score.criteria.weight,
      scorePercentage: new Decimal(score.score)
        .dividedBy(new Decimal(score.maxScore))
        .times(100)
        .toDecimalPlaces(2),
      status: new Decimal(score.score).gte(new Decimal(score.criteria.minPassingScore))
        ? 'PASS'
        : 'FAIL',
    }));

    const totalScore = await this.calculateAssessmentScore(assessmentId);
    const passedCriteria = breakdown.filter((b) => b.status === 'PASS').length;

    return {
      breakdown,
      totalScore,
      totalCriteria: breakdown.length,
      passedCriteria,
      passPercentage: new Decimal(passedCriteria)
        .dividedBy(new Decimal(breakdown.length))
        .times(100)
        .toDecimalPlaces(2),
    };
  }

  /**
   * Determine accreditation decision based on total score and criteria
   */
  async determineAccreditationDecision(assessmentId: string): Promise<string> {
    const assessment = await this.prisma.assessment.findUnique({
      where: { assessmentId },
      include: { scores: { include: { criteria: true } } },
    });

    if (!assessment) {
      return 'PENDING_REVIEW';
    }

    const scoring = await this.getAssessmentScoringBreakdown(assessmentId);

    // All criteria must pass
    if (scoring.passedCriteria < scoring.totalCriteria) {
      return 'DENIED';
    }

    // Total score >= 75 for full accreditation
    if (scoring.totalScore.gte(75)) {
      return 'ACCREDITED';
    }

    // Total score >= 60 for conditional accreditation
    if (scoring.totalScore.gte(60)) {
      return 'CONDITIONALLY_ACCREDITED';
    }

    return 'DENIED';
  }

  /**
   * Get accreditation criteria
   */
  async getAccreditationCriteria(active = true) {
    return this.prisma.accreditationCriteria.findMany({
      where: { active },
      orderBy: { category: 'asc' },
    });
  }

  /**
   * Get criteria by category
   */
  async getCriteriaByCategory(category: string) {
    return this.prisma.accreditationCriteria.findMany({
      where: { category, active: true },
    });
  }

  /**
   * Compare scores across vendors
   */
  async compareVendorScores(vendorIds: string[]) {
    const comparisons: any[] = [];

    for (const vendorId of vendorIds) {
      const latestAssessment = await this.prisma.assessment.findFirst({
        where: { vendorId },
        include: { vendor: true, scores: { include: { criteria: true } } },
        orderBy: { createdAt: 'desc' },
      });

      if (latestAssessment) {
        const scoring = await this.getAssessmentScoringBreakdown(latestAssessment.id);
        comparisons.push({
          vendorId,
          vendorName: latestAssessment.vendor.vendorName,
          assessmentDate: latestAssessment.assessmentDate,
          totalScore: scoring.totalScore,
          passedCriteria: scoring.passedCriteria,
          totalCriteria: scoring.totalCriteria,
          status: latestAssessment.accreditationDecision,
        });
      }
    }

    return comparisons.sort((a, b) => new Decimal(b.totalScore).minus(new Decimal(a.totalScore)).toNumber());
  }
}
