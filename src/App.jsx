import React, { useState, useCallback } from 'react';
import Welcome from './components/Welcome.jsx';
import Question from './components/Question.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import Results from './components/Results.jsx';
import Education from './components/Education.jsx';
import {
  getNextItemClusterBased,
  getNextItemTotalScore,
  getResultsSummary
} from './logic/catEngine.js';
import './styles/main.css';

function App() {
  // Application state
  const [screen, setScreen] = useState('welcome'); // 'welcome', 'test', 'results', 'education'
  const [mode, setMode] = useState(null); // 'cluster' or 'total'
  const [responses, setResponses] = useState({});
  const [currentItem, setCurrentItem] = useState(null);
  const [currentCluster, setCurrentCluster] = useState(null);
  const [clusterStatus, setClusterStatus] = useState({});
  const [results, setResults] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);

  // Start the test with selected mode
  const handleSelectMode = useCallback((selectedMode) => {
    setMode(selectedMode);
    setResponses({});
    setQuestionNumber(1);

    // Get first item based on mode
    let nextState;
    if (selectedMode === 'cluster') {
      nextState = getNextItemClusterBased({});
    } else {
      nextState = getNextItemTotalScore({});
    }

    setCurrentItem(nextState.item);
    setCurrentCluster(nextState.currentCluster || null);
    setClusterStatus(nextState.clusterStatus || {});
    setScreen('test');
  }, []);

  // Handle response to a question
  const handleAnswer = useCallback((itemId, score) => {
    const newResponses = { ...responses, [itemId]: score };
    setResponses(newResponses);

    // Determine next item or if test is complete
    let nextState;
    if (mode === 'cluster') {
      nextState = getNextItemClusterBased(newResponses);
    } else {
      nextState = getNextItemTotalScore(newResponses);
    }

    if (nextState.status === 'continue') {
      // Continue with next item
      setCurrentItem(nextState.item);
      setCurrentCluster(nextState.currentCluster || null);
      setClusterStatus(nextState.clusterStatus || {});
      setQuestionNumber(prev => prev + 1);
    } else {
      // Test is complete
      const summary = getResultsSummary(newResponses, mode);
      setResults(summary);
      setClusterStatus(nextState.clusterStatus || {});
      setScreen('results');
    }
  }, [responses, mode]);

  // Restart the assessment
  const handleRestart = useCallback(() => {
    setScreen('welcome');
    setMode(null);
    setResponses({});
    setCurrentItem(null);
    setCurrentCluster(null);
    setClusterStatus({});
    setResults(null);
    setQuestionNumber(1);
  }, []);

  // Navigate to education page
  const handleShowEducation = useCallback(() => {
    setScreen('education');
  }, []);

  // Go back from education
  const handleBackFromEducation = useCallback(() => {
    setScreen('welcome');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <span className="app-title" onClick={handleRestart} style={{ cursor: 'pointer' }}>
            PCL-5 CAT
          </span>
          <div className="header-actions">
            {screen === 'welcome' && (
              <button className="education-button" onClick={handleShowEducation}>
                Learn About the Algorithm
              </button>
            )}
            {(screen === 'test' || screen === 'results') && (
              <button className="exit-button" onClick={handleRestart}>
                Exit
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        {screen === 'welcome' && (
          <Welcome onSelectMode={handleSelectMode} onShowEducation={handleShowEducation} />
        )}

        {screen === 'test' && currentItem && (
          <div className="test-container">
            <ProgressBar
              responses={responses}
              mode={mode}
              currentCluster={currentCluster}
              clusterStatus={clusterStatus}
            />
            <Question
              item={currentItem}
              currentCluster={currentCluster}
              onAnswer={handleAnswer}
              questionNumber={questionNumber}
              mode={mode}
            />
          </div>
        )}

        {screen === 'results' && results && (
          <Results results={results} onRestart={handleRestart} />
        )}

        {screen === 'education' && (
          <Education onBack={handleBackFromEducation} />
        )}
      </main>

      {screen !== 'education' && (
        <footer className="app-footer">
          <p>Based on the PCL-5 (Weathers et al., 2013) and Finkelman et al. CAT methodology</p>
        </footer>
      )}
    </div>
  );
}

export default App;
