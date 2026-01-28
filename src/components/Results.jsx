import React from 'react';
import { OPTIMAL_CLUSTER_ORDER, CLUSTERS } from '../data/pcl5Items.js';

function Results({ results, onRestart }) {
  const { mode, classification, itemStats } = results;
  const isPositive = classification === 'positive';

  return (
    <div className="results">
      <h1>Assessment Complete</h1>

      <div className={`classification-card ${isPositive ? 'positive' : 'negative'}`}>
        <div className="classification-icon">
          {isPositive ? '!' : '\u2713'}
        </div>
        <h2 className="classification-label">
          {isPositive ? 'Screen Positive' : 'Screen Negative'}
        </h2>
        <p className="interpretation">{results.interpretation}</p>
      </div>

      <div className="results-details">
        <h3>Test Efficiency</h3>
        <div className="efficiency-stats">
          <div className="stat">
            <span className="stat-value">{itemStats.administered}</span>
            <span className="stat-label">Items Administered</span>
          </div>
          <div className="stat">
            <span className="stat-value">{itemStats.saved}</span>
            <span className="stat-label">Items Saved</span>
          </div>
          <div className="stat">
            <span className="stat-value">{itemStats.percentSaved}%</span>
            <span className="stat-label">Reduction</span>
          </div>
        </div>
      </div>

      {mode === 'total' && (
        <div className="score-breakdown">
          <h3>Score Summary</h3>
          <div className="score-display">
            <div className="score-value">
              <span className="score-number">{results.totalScore}</span>
              <span className="score-max">/ {results.maxScore}</span>
            </div>
            <div className="cutoff-indicator">
              <span>Cutoff: {results.cutoff}</span>
              {results.totalScore >= results.cutoff ? (
                <span className="above-cutoff">Score meets cutoff</span>
              ) : (
                <span className="below-cutoff">Score below cutoff</span>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'cluster' && results.clusterResults && (
        <div className="cluster-breakdown">
          <h3>Cluster Results</h3>
          <div className="cluster-results">
            {OPTIMAL_CLUSTER_ORDER.map((clusterId) => {
              const clusterResult = results.clusterResults[clusterId];
              const cluster = CLUSTERS[clusterId];

              return (
                <div
                  key={clusterId}
                  className={`cluster-result ${clusterResult.met ? 'met' : 'not-met'}`}
                >
                  <div className="cluster-header">
                    <span className="cluster-id">Cluster {clusterId}</span>
                    <span className={`cluster-status ${clusterResult.met ? 'positive' : 'negative'}`}>
                      {clusterResult.met ? 'Met' : 'Not Met'}
                    </span>
                  </div>
                  <div className="cluster-name">{cluster.fullName}</div>
                  <div className="cluster-details">
                    <span>
                      {clusterResult.endorsements} of {clusterResult.threshold} required
                    </span>
                    <span>
                      ({clusterResult.answeredItems} of {clusterResult.totalItems} items administered)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="disclaimer">
        <h3>Important Notice</h3>
        <p>
          This is a screening tool and not a diagnostic instrument. A positive
          screen indicates the need for further clinical evaluation by a qualified
          mental health professional. A negative screen does not rule out PTSD.
        </p>
      </div>

      <button className="restart-button" onClick={onRestart}>
        Start New Assessment
      </button>
    </div>
  );
}

export default Results;
