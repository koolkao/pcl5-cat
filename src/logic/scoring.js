import { CLUSTERS, ENDORSEMENT_THRESHOLD, TOTAL_SCORE_CUTOFF } from '../data/pcl5Items.js';

/**
 * Check if a response counts as "endorsed" (score >= 2)
 * @param {number} score - Response score (0-4)
 * @returns {boolean} - Whether the item is endorsed
 */
export function isEndorsed(score) {
  return score >= ENDORSEMENT_THRESHOLD;
}

/**
 * Calculate total score from responses
 * @param {Object} responses - Map of itemId to score
 * @returns {number} - Total score
 */
export function calculateTotalScore(responses) {
  return Object.values(responses).reduce((sum, score) => sum + score, 0);
}

/**
 * Count endorsements for a specific cluster
 * @param {Object} responses - Map of itemId to score
 * @param {string} clusterId - Cluster identifier (B, C, D, or E)
 * @returns {number} - Number of endorsed items in the cluster
 */
export function countClusterEndorsements(responses, clusterId) {
  const cluster = CLUSTERS[clusterId];
  if (!cluster) return 0;

  return cluster.items.filter(itemId => {
    const score = responses[itemId];
    return score !== undefined && isEndorsed(score);
  }).length;
}

/**
 * Check if a cluster meets its threshold (positive)
 * @param {Object} responses - Map of itemId to score
 * @param {string} clusterId - Cluster identifier
 * @returns {boolean} - Whether cluster threshold is met
 */
export function isClusterPositive(responses, clusterId) {
  const cluster = CLUSTERS[clusterId];
  if (!cluster) return false;

  const endorsements = countClusterEndorsements(responses, clusterId);
  return endorsements >= cluster.threshold;
}

/**
 * Check if it's impossible for a cluster to meet its threshold
 * @param {Object} responses - Map of itemId to score
 * @param {string} clusterId - Cluster identifier
 * @returns {boolean} - Whether cluster is definitively negative
 */
export function isClusterDefinitivelyNegative(responses, clusterId) {
  const cluster = CLUSTERS[clusterId];
  if (!cluster) return false;

  const endorsements = countClusterEndorsements(responses, clusterId);
  const answeredItems = cluster.items.filter(id => responses[id] !== undefined).length;
  const remainingItems = cluster.items.length - answeredItems;

  // Maximum possible endorsements = current + all remaining
  const maxPossibleEndorsements = endorsements + remainingItems;

  return maxPossibleEndorsements < cluster.threshold;
}

/**
 * Get cluster results summary
 * @param {Object} responses - Map of itemId to score
 * @returns {Object} - Results for each cluster
 */
export function getClusterResults(responses) {
  const results = {};

  for (const [clusterId, cluster] of Object.entries(CLUSTERS)) {
    const endorsements = countClusterEndorsements(responses, clusterId);
    const answeredItems = cluster.items.filter(id => responses[id] !== undefined).length;

    results[clusterId] = {
      name: cluster.name,
      fullName: cluster.fullName,
      endorsements,
      threshold: cluster.threshold,
      totalItems: cluster.items.length,
      answeredItems,
      met: endorsements >= cluster.threshold
    };
  }

  return results;
}

/**
 * Determine overall PTSD classification based on cluster results
 * DSM-5 requires ALL clusters to meet their thresholds
 * @param {Object} responses - Map of itemId to score
 * @returns {boolean} - Whether PTSD criteria are met
 */
export function meetsDSM5Criteria(responses) {
  return Object.keys(CLUSTERS).every(clusterId =>
    isClusterPositive(responses, clusterId)
  );
}

/**
 * Determine classification based on total score
 * @param {Object} responses - Map of itemId to score
 * @returns {boolean} - Whether total score meets cutoff
 */
export function meetsTotalScoreCutoff(responses) {
  const totalScore = calculateTotalScore(responses);
  return totalScore >= TOTAL_SCORE_CUTOFF;
}

/**
 * Calculate maximum possible total score given current responses
 * @param {Object} responses - Map of itemId to score
 * @param {number} totalItems - Total number of items
 * @returns {number} - Maximum possible total score
 */
export function calculateMaxPossibleScore(responses, totalItems = 20) {
  const currentScore = calculateTotalScore(responses);
  const answeredCount = Object.keys(responses).length;
  const remainingItems = totalItems - answeredCount;
  // Remaining items could each score up to 4
  return currentScore + (remainingItems * 4);
}

/**
 * Calculate minimum possible total score given current responses
 * @param {Object} responses - Map of itemId to score
 * @returns {number} - Minimum possible total score (current score, since remaining could be 0)
 */
export function calculateMinPossibleScore(responses) {
  return calculateTotalScore(responses);
}
