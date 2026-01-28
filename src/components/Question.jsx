import React from 'react';
import { RESPONSE_OPTIONS, CLUSTERS } from '../data/pcl5Items.js';

function Question({ item, currentCluster, onAnswer, questionNumber, mode }) {
  const cluster = CLUSTERS[item.cluster];

  return (
    <div className="question">
      <div className="question-header">
        <span className="question-number">Question {questionNumber}</span>
        {mode === 'cluster' && currentCluster && (
          <span className="cluster-badge">
            Cluster {item.cluster}: {cluster?.name}
          </span>
        )}
      </div>

      <div className="question-prompt">
        <p className="question-intro">
          In the past month, how much were you bothered by:
        </p>
        <p className="question-text">{item.text}</p>
      </div>

      <div className="response-options">
        {RESPONSE_OPTIONS.map((option) => (
          <button
            key={option.value}
            className="response-button"
            onClick={() => onAnswer(item.id, option.value)}
          >
            <span className="response-value">{option.value}</span>
            <span className="response-label">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
