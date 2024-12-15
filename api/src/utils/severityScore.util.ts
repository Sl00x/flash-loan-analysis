import { ScoringEnum } from 'src/block/interface/BlockTransaction';

export enum SeverityLabel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export const getSeverityFromScore = (score: number) => {
  if (score <= ScoringEnum.SUSPICIOUS) return SeverityLabel.LOW;
  if (score < ScoringEnum.DANGEROUS) return SeverityLabel.MEDIUM;
  if (score < ScoringEnum.CRITICAL) return SeverityLabel.HIGH;
  return SeverityLabel.CRITICAL;
};

export const getScoreLevel = (
  value: number,
  levels: [number, number, number],
): ScoringEnum => {
  if (value <= levels[0]) return ScoringEnum.NO_SUSPICIOUS;
  if (value < levels[1]) return ScoringEnum.SUSPICIOUS;
  if (value < levels[2]) return ScoringEnum.DANGEROUS;
  return ScoringEnum.CRITICAL;
};
