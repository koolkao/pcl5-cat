import React from 'react';
import { OPTIMAL_CLUSTER_ORDER, CLUSTERS } from '../data/pcl5Items.js';

function ProgressBar({ responses, mode, currentCluster, clusterStatus }) {
  const answeredCount = Object.keys(responses).length;
  const totalItems = 20;
  const progressPercent = (answeredCount / totalItems) * 100;

  if (mode === 'cluster') {
    return (
      <div className="progress-container">
        <div className="progress-info">
          <span>Items administered: {answeredCount}</span>
          <span>Total items: {totalItems}</span>
        </div>

        <div className="cluster-progress">
          {OPTIMAL_CLUSTER_ORDER.map((clusterId) => {
            const cluster = CLUSTERS[clusterId];
            const status = clusterStatus?.[clusterId];
            const isCurrent = clusterId === currentCluster;

            let statusClass = 'pending';
            if (status?.positive) {
              statusClass = 'positive';
            } else if (status?.definitivelyNegative) {
              statusClass = 'negative';
            } else if (isCurrent) {
              statusClass = 'current';
            } else if (status?.answered > 0) {
              statusClass = 'in-progress';
            }

            return (
              <div
                key={clusterId}
                className={`cluster-indicator ${statusClass}`}
                title={`${cluster.name}: ${status?.endorsements || 0}/${status?.threshold} endorsed`}
              >
                <span className="cluster-letter">{clusterId}</span>
                <span className="cluster-name">{cluster.name}</span>
                {status && (
                  <span className="cluster-count">
                    {status.endorsements}/{status.threshold}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    );
  }

  // Total score mode
  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>Items administered: {answeredCount}</span>
        <span>Total items: {totalItems}</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
