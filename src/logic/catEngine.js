import {
  PCL5_ITEMS,
  CLUSTERS,
  OPTIMAL_CLUSTER_ORDER,
  TOTAL_SCORE_CUTOFF,
  MAX_TOTAL_SCORE
} from '../data/pcl5Items.js';

import {
  isEndorsed,
  calculateTotalScore,
  countClusterEndorsements,
  isClusterPositive,
  isClusterDefinitivelyNegative,
  calculateMaxPossibleScore,
  getClusterResults,
  meetsDSM5Criteria
} from './scoring.js';

/**
 * CAT Engine for PCL-5 assessment
 * Implements countdown (curtailment) method per Finkelman et al.
 */

/**
 * Get items for a cluster ordered by mean score (most endorsed first)
 * @param {string} clusterId - Cluster identifier
 * @returns {Array} - Ordered item objects
 */
export function getClusterItemsOrdered(clusterId) {
  const cluster = CLUSTERS[clusterId];
  if (!cluster) return [];

  const clusterItems = PCL5_ITEMS.filter(item => cluster.items.includes(item.id));
  // Sort by mean score descending (most frequently endorsed first)
  return clusterItems.sort((a, b) => b.meanScore - a.meanScore);
}

/**
 * Get all items in optimal order for cluster-based CAT
 * Order: C → E → B → D, with items within clusters ordered by mean score
 * @returns {Array} - Ordered item objects
 */
export function getAllItemsInCATOrder() {
  const orderedItems = [];

  for (const clusterId of OPTIMAL_CLUSTER_ORDER) {
    orderedItems.push(...getClusterItemsOrdered(clusterId));
  }

  return orderedItems;
}

/**
 * Get all items in standard order for total score mode
 * Items ordered by mean score (most endorsed first) for efficiency
 * @returns {Array} - Ordered item objects
 */
export function getAllItemsForTotalScore() {
  // Order all items by mean score for maximum efficiency
  return [...PCL5_ITEMS].sort((a, b) => b.meanScore - a.meanScore);
}

/**
 * Determine the next item to administer in cluster-based CAT mode
 * Implements countdown method with optimal cluster ordering
 *
 * @param {Object} responses - Map of itemId to score
 * @returns {Object} - { item, status, clusterStatus }
 *   - item: next item to administer (null if test complete)
 *   - status: 'continue', 'positive', or 'negative'
 *   - clusterStatus: current cluster statuses
 */
export function getNextItemClusterBased(responses) {
  const clusterStatus = {};

  for (const clusterId of OPTIMAL_CLUSTER_ORDER) {
    const cluster = CLUSTERS[clusterId];
    const endorsements = countClusterEndorsements(responses, clusterId);
    const answeredItems = cluster.items.filter(id => responses[id] !== undefined);
    const unansweredItems = cluster.items.filter(id => responses[id] === undefined);

    clusterStatus[clusterId] = {
      endorsements,
      threshold: cluster.threshold,
      answered: answeredItems.length,
      total: cluster.items.length,
      remaining: unansweredItems.length,
      positive: endorsements >= cluster.threshold,
      definitivelyNegative: isClusterDefinitivelyNegative(responses, clusterId)
    };

    // Check if this cluster is definitively negative
    if (clusterStatus[clusterId].definitivelyNegative) {
      // Early termination - overall result is negative
      return {
        item: null,
        status: 'negative',
        clusterStatus,
        terminationReason: `Cluster ${clusterId} (${cluster.name}) cannot meet threshold`
      };
    }

    // If cluster is not yet positive and has unanswered items, administer next item
    if (!clusterStatus[clusterId].positive && unansweredItems.length > 0) {
      // Get items ordered by mean score within this cluster
      const orderedClusterItems = getClusterItemsOrdered(clusterId);
      const nextItem = orderedClusterItems.find(item => responses[item.id] === undefined);

      return {
        item: nextItem,
        status: 'continue',
        clusterStatus,
        currentCluster: clusterId
      };
    }

    // Cluster is positive or definitively determined, move to next cluster
  }

  // All clusters have been processed - check final result
  const allClustersPositive = OPTIMAL_CLUSTER_ORDER.every(
    clusterId => clusterStatus[clusterId].positive
  );

  return {
    item: null,
    status: allClustersPositive ? 'positive' : 'negative',
    clusterStatus,
    terminationReason: allClustersPositive
      ? 'All cluster criteria met'
      : 'Not all cluster criteria could be met'
  };
}

/**
 * Determine the next item to administer in total score mode
 * Implements countdown method for total score cutoff
 *
 * @param {Object} responses - Map of itemId to score
 * @returns {Object} - { item, status, scoreInfo }
 */
export function getNextItemTotalScore(responses) {
  const currentScore = calculateTotalScore(responses);
  const answeredCount = Object.keys(responses).length;
  const remainingCount = PCL5_ITEMS.length - answeredCount;

  const maxPossibleScore = calculateMaxPossibleScore(responses, PCL5_ITEMS.length);
  const minPossibleScore = currentScore; // Remaining items could all be 0

  const scoreInfo = {
    currentScore,
    answeredCount,
    remainingCount,
    maxPossibleScore,
    minPossibleScore,
    cutoff: TOTAL_SCORE_CUTOFF
  };

  // Check for early termination - definitely positive
  if (minPossibleScore >= TOTAL_SCORE_CUTOFF) {
    return {
      item: null,
      status: 'positive',
      scoreInfo,
      terminationReason: `Score already at ${currentScore}, meets cutoff of ${TOTAL_SCORE_CUTOFF}`
    };
  }

  // Check for early termination - definitely negative
  if (maxPossibleScore < TOTAL_SCORE_CUTOFF) {
    return {
      item: null,
      status: 'negative',
      scoreInfo,
      terminationReason: `Maximum possible score (${maxPossibleScore}) cannot reach cutoff of ${TOTAL_SCORE_CUTOFF}`
    };
  }

  // Continue testing - get next item ordered by mean score
  if (remainingCount > 0) {
    const orderedItems = getAllItemsForTotalScore();
    const nextItem = orderedItems.find(item => responses[item.id] === undefined);

    return {
      item: nextItem,
      status: 'continue',
      scoreInfo
    };
  }

  // All items answered - final determination
  return {
    item: null,
    status: currentScore >= TOTAL_SCORE_CUTOFF ? 'positive' : 'negative',
    scoreInfo,
    terminationReason: 'All items administered'
  };
}

/**
 * Calculate items saved statistics
 * @param {Object} responses - Map of itemId to score
 * @returns {Object} - { administered, total, saved, percentSaved }
 */
export function calculateItemsSaved(responses) {
  const administered = Object.keys(responses).length;
  const total = PCL5_ITEMS.length;
  const saved = total - administered;
  const percentSaved = Math.round((saved / total) * 100);

  return {
    administered,
    total,
    saved,
    percentSaved
  };
}

/**
 * Get a summary of the test results
 * @param {Object} responses - Map of itemId to score
 * @param {string} mode - 'cluster' or 'total'
 * @returns {Object} - Complete results summary
 */
export function getResultsSummary(responses, mode) {
  const itemStats = calculateItemsSaved(responses);

  if (mode === 'cluster') {
    const clusterResults = getClusterResults(responses);
    const meetsAllCriteria = meetsDSM5Criteria(responses);

    return {
      mode: 'cluster',
      classification: meetsAllCriteria ? 'positive' : 'negative',
      clusterResults,
      itemStats,
      interpretation: meetsAllCriteria
        ? 'Meets DSM-5 criteria for PTSD (all cluster thresholds met)'
        : 'Does not meet DSM-5 criteria for PTSD (one or more cluster thresholds not met)'
    };
  } else {
    const totalScore = calculateTotalScore(responses);
    const meetsThreshold = totalScore >= TOTAL_SCORE_CUTOFF;

    return {
      mode: 'total',
      classification: meetsThreshold ? 'positive' : 'negative',
      totalScore,
      cutoff: TOTAL_SCORE_CUTOFF,
      maxScore: MAX_TOTAL_SCORE,
      itemStats,
      interpretation: meetsThreshold
        ? `Total score (${totalScore}) meets or exceeds cutoff of ${TOTAL_SCORE_CUTOFF} for provisional PTSD`
        : `Total score (${totalScore}) is below cutoff of ${TOTAL_SCORE_CUTOFF} for provisional PTSD`
    };
  }
}
