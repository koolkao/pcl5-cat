import React from 'react';

function Welcome({ onSelectMode, onShowEducation }) {
  return (
    <div className="welcome">
      <h1>PCL-5 Assessment</h1>
      <p className="subtitle">PTSD Checklist for DSM-5</p>

      <div className="description">
        <p>
          This assessment uses Computer Adaptive Testing (CAT) to efficiently
          evaluate PTSD symptoms. The test may end early once a classification
          can be determined.
        </p>
      </div>

      <h2>Select Scoring Method</h2>

      <div className="mode-cards">
        <button
          className="mode-card"
          onClick={() => onSelectMode('total')}
        >
          <h3>Total Score Method</h3>
          <p className="mode-description">
            Uses a total score cutoff of 33 or higher for provisional PTSD classification.
          </p>
          <ul className="mode-details">
            <li>Straightforward scoring</li>
            <li>Single cutoff threshold</li>
            <li>Widely used in research</li>
          </ul>
        </button>

        <button
          className="mode-card"
          onClick={() => onSelectMode('cluster')}
        >
          <h3>DSM-5 Cluster Method</h3>
          <p className="mode-description">
            Evaluates each symptom cluster against DSM-5 diagnostic criteria.
          </p>
          <ul className="mode-details">
            <li>Cluster-by-cluster analysis</li>
            <li>Optimal ordering (C-E-B-D)</li>
            <li>Maximum efficiency</li>
          </ul>
          <span className="recommended-badge">Recommended for CAT</span>
        </button>
      </div>

      <div className="education-link-container">
        <button className="education-link" onClick={onShowEducation}>
          Learn how the CAT algorithm works
        </button>
      </div>

      <div className="disclaimer">
        <p>
          <strong>Note:</strong> This is a screening tool, not a diagnostic instrument.
          A positive result indicates a need for further clinical evaluation.
        </p>
      </div>
    </div>
  );
}

export default Welcome;
