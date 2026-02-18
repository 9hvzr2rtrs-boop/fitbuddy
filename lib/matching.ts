export type CandidateInput = {
  distanceKm: number;
  sharedActivities: number;
  skillGap: number;
  availabilityOverlapMinutes: number;
  goalOverlap: number;
};

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export function calculateCompatibility(input: CandidateInput): number {
  const distanceScore = clamp(100 - input.distanceKm * 4);
  const activitiesScore = clamp(input.sharedActivities * 20);
  const skillScore = clamp(100 - input.skillGap * 25);
  const availabilityScore = clamp(input.availabilityOverlapMinutes / 3);
  const goalScore = clamp(input.goalOverlap * 30);

  const weighted =
    distanceScore * 0.22 +
    activitiesScore * 0.24 +
    skillScore * 0.16 +
    availabilityScore * 0.2 +
    goalScore * 0.18;

  return Math.round(clamp(weighted));
}
