import React, { useEffect, useRef } from 'react';

function Education({ onBack }) {
  const slidesContainerRef = useRef(null);

  useEffect(() => {
    // Load Reveal.js dynamically
    const loadReveal = async () => {
      // Add Reveal.js CSS
      const revealCss = document.createElement('link');
      revealCss.rel = 'stylesheet';
      revealCss.href = 'https://cdn.jsdelivr.net/npm/reveal.js@4.5.0/dist/reveal.css';
      document.head.appendChild(revealCss);

      const themeCss = document.createElement('link');
      themeCss.rel = 'stylesheet';
      themeCss.href = 'https://cdn.jsdelivr.net/npm/reveal.js@4.5.0/dist/theme/white.css';
      document.head.appendChild(themeCss);

      // Load Reveal.js script
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/reveal.js@4.5.0/dist/reveal.js';
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        if (window.Reveal && slidesContainerRef.current) {
          window.Reveal.initialize({
            hash: true,
            slideNumber: true,
            transition: 'slide',
            center: false,
            width: 1100,
            height: 700,
            margin: 0.1,
            embedded: true,
            keyboardCondition: 'focused'
          });
        }
      };
    };

    loadReveal();

    return () => {
      // Cleanup Reveal.js
      if (window.Reveal) {
        window.Reveal.destroy();
      }
    };
  }, []);

  return (
    <div className="education-page">
      <div className="education-header">
        <button className="back-button" onClick={onBack}>
          Back to Assessment
        </button>
        <h2>PCL-5 CAT Educational Material</h2>
      </div>

      <div className="reveal-container" ref={slidesContainerRef}>
        <div className="reveal">
          <div className="slides">
            {/* Title Slide */}
            <section className="center-slide">
              <h1>PCL-5 Computerized Adaptive Testing (CAT)</h1>
              <h3>Understanding the Algorithm for Clinical Practice</h3>
              <p style={{ marginTop: '40px' }}>
                <strong>Based on:</strong> Finkelman et al. (2017)<br />
                <em>Psychological Assessment</em>
              </p>
              <p className="small-text" style={{ marginTop: '20px' }}>
                Educational Material for Clinicians
              </p>
            </section>

            {/* Learning Objectives */}
            <section>
              <h2>Learning Objectives</h2>
              <p>After this presentation, you will understand:</p>
              <ol>
                <li>Why adaptive testing reduces respondent burden</li>
                <li>The <strong>Countdown Method</strong> (curtailment) for early termination</li>
                <li>DSM-5 <strong>cluster-based scoring</strong> requirements</li>
                <li>Mathematical decision rules for classification</li>
                <li>Optimal item ordering strategies</li>
                <li>Expected efficiency gains in clinical practice</li>
              </ol>
            </section>

            {/* PCL-5 Overview */}
            <section>
              <h2>The PCL-5 Instrument</h2>
              <div className="definition-box">
                <strong>PCL-5</strong> = PTSD Checklist for DSM-5<br />
                A 20-item self-report measure for PTSD symptom assessment
              </div>

              <h3>Response Scale (0-4 Likert)</h3>
              <table className="edu-table">
                <thead>
                  <tr>
                    <th>Score</th>
                    <th>Label</th>
                    <th>Interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>0</td><td>Not at all</td><td rowSpan="2">Not Endorsed</td></tr>
                  <tr><td>1</td><td>A little bit</td></tr>
                  <tr className="endorsed-row"><td>2</td><td>Moderately</td><td rowSpan="3"><strong>Endorsed</strong></td></tr>
                  <tr className="endorsed-row"><td>3</td><td>Quite a bit</td></tr>
                  <tr className="endorsed-row"><td>4</td><td>Extremely</td></tr>
                </tbody>
              </table>

              <div className="formula-box">
                <strong>Endorsement Rule:</strong> Item is endorsed if score {'\u2265'} 2
              </div>
            </section>

            {/* DSM-5 Clusters */}
            <section>
              <h2>DSM-5 PTSD Symptom Clusters</h2>
              <table className="edu-table">
                <thead>
                  <tr>
                    <th>Cluster</th>
                    <th>Name</th>
                    <th>Items</th>
                    <th>Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>B</strong></td>
                    <td>Intrusion symptoms</td>
                    <td>1-5 (5 items)</td>
                    <td>{'\u2265'} 1 endorsed</td>
                  </tr>
                  <tr>
                    <td><strong>C</strong></td>
                    <td>Avoidance symptoms</td>
                    <td>6-7 (2 items)</td>
                    <td>{'\u2265'} 1 endorsed</td>
                  </tr>
                  <tr>
                    <td><strong>D</strong></td>
                    <td>Negative cognitions/mood</td>
                    <td>8-14 (7 items)</td>
                    <td>{'\u2265'} 2 endorsed</td>
                  </tr>
                  <tr>
                    <td><strong>E</strong></td>
                    <td>Arousal/reactivity</td>
                    <td>15-20 (6 items)</td>
                    <td>{'\u2265'} 2 endorsed</td>
                  </tr>
                </tbody>
              </table>

              <div className="formula-box">
                <strong>DSM-5 Criteria Met:</strong> ALL four clusters must meet their thresholds
              </div>
            </section>

            {/* The Countdown Method */}
            <section>
              <h2>The Countdown Method (Curtailment)</h2>
              <div className="definition-box">
                <strong>Countdown Method:</strong> Terminate testing as soon as the classification
                result becomes <em>deterministic</em> (mathematically certain).
              </div>

              <h3>Two Termination Conditions:</h3>

              <div className="example-box positive-bg">
                <strong>1. Positive Termination:</strong><br />
                Stop when the threshold has been reached.<br />
                <em>Example: Cluster needs 1 endorsement, patient endorses first item - Stop cluster</em>
              </div>

              <div className="example-box negative-bg">
                <strong>2. Negative Termination:</strong><br />
                Stop when it becomes <em>impossible</em> to reach the threshold.<br />
                <em>Example: Cluster needs 2 endorsements, only 1 item remains with 0 current - Stop</em>
              </div>
            </section>

            {/* Mathematical Notation */}
            <section>
              <h2>Mathematical Notation</h2>
              <div className="formula-box">
                <table className="notation-table">
                  <tbody>
                    <tr><td><strong>x<sub>i</sub></strong></td><td>= Response to item i (0, 1, 2, 3, or 4)</td></tr>
                    <tr><td><strong>E<sub>i</sub></strong></td><td>= 1 if x<sub>i</sub> {'\u2265'} 2 (endorsed), 0 otherwise</td></tr>
                    <tr><td><strong>C<sub>k</sub></strong></td><td>= Set of items in cluster k</td></tr>
                    <tr><td><strong>t<sub>k</sub></strong></td><td>= Threshold for cluster k</td></tr>
                    <tr><td><strong>n<sub>k</sub></strong></td><td>= Total items in cluster k</td></tr>
                    <tr><td><strong>a<sub>k</sub></strong></td><td>= Number of items answered in cluster k</td></tr>
                    <tr><td><strong>e<sub>k</sub></strong></td><td>= Current endorsement count in cluster k</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Decision Rules */}
            <section>
              <h2>Cluster-Level Decision Rules</h2>

              <div className="formula-box positive-bg">
                <h3 className="positive">Cluster is POSITIVE when:</h3>
                <p className="math-block">
                  e<sub>k</sub> {'\u2265'} t<sub>k</sub>
                </p>
                <p>Current endorsements meet or exceed threshold</p>
              </div>

              <div className="formula-box negative-bg">
                <h3 className="negative">Cluster is DEFINITIVELY NEGATIVE when:</h3>
                <p className="math-block">
                  e<sub>k</sub><sup>max</sup> &lt; t<sub>k</sub>
                </p>
                <p>Maximum possible endorsements cannot reach threshold</p>
              </div>

              <div className="warning-box">
                <strong>Critical Point:</strong> If ANY cluster becomes definitively negative,
                the entire test terminates immediately (DSM-5 requires ALL clusters positive).
              </div>
            </section>

            {/* Optimal Cluster Order */}
            <section>
              <h2>Optimal Cluster Order</h2>

              <div className="formula-box highlight-box">
                <h3>Optimal Order (Finkelman et al.):</h3>
                <p style={{ fontSize: '1.5em', fontWeight: 'bold' }}>
                  C - E - B - D
                </p>
                <p className="small-text">Avoidance - Arousal - Intrusion - Cognitions/Mood</p>
              </div>

              <table className="edu-table">
                <thead>
                  <tr>
                    <th>Cluster</th>
                    <th>Items</th>
                    <th>% Negative in Sample</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="highlight-row">
                    <td><strong>C (Avoidance)</strong></td>
                    <td>2</td>
                    <td><strong>89.2%</strong></td>
                  </tr>
                  <tr>
                    <td>E (Arousal)</td>
                    <td>6</td>
                    <td>73.5%</td>
                  </tr>
                  <tr>
                    <td>B (Intrusion)</td>
                    <td>5</td>
                    <td>61.3%</td>
                  </tr>
                  <tr>
                    <td>D (Cognitions)</td>
                    <td>7</td>
                    <td>68.9%</td>
                  </tr>
                </tbody>
              </table>
            </section>

            {/* Efficiency Comparison */}
            <section>
              <h2>Efficiency: Ordering Comparison</h2>

              <table className="edu-table">
                <thead>
                  <tr>
                    <th>Cluster Order</th>
                    <th>Average Items</th>
                    <th>Savings vs. Full Test</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Standard (B, C, D, E)</td>
                    <td>5.35 items</td>
                    <td>73% reduction</td>
                  </tr>
                  <tr className="highlight-row">
                    <td><strong>Optimal (C, E, B, D)</strong></td>
                    <td><strong>2.70 items</strong></td>
                    <td><strong>86.5% reduction</strong></td>
                  </tr>
                  <tr>
                    <td>Worst case (D, B, E, C)</td>
                    <td>6.57 items</td>
                    <td>67% reduction</td>
                  </tr>
                </tbody>
              </table>

              <div className="warning-box">
                <strong>Impact:</strong> Optimal ordering administers ~50% fewer items than standard PCL-5 order!
              </div>

              <p className="citation">Data from Finkelman et al. (2017), N=942 Hurricane Sandy survivors</p>
            </section>

            {/* Example: Negative */}
            <section>
              <h2>Example Session: Negative Result</h2>
              <p><strong>Patient:</strong> Low symptom burden, screens negative</p>

              <table className="edu-table small-text">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Cluster</th>
                    <th>Item</th>
                    <th>Response</th>
                    <th>Endorsements</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>C</td>
                    <td>6: Avoiding memories...</td>
                    <td>1 (A little bit)</td>
                    <td>0/1 needed</td>
                    <td>Continue</td>
                  </tr>
                  <tr className="negative-row">
                    <td>2</td>
                    <td>C</td>
                    <td>7: Avoiding reminders...</td>
                    <td>0 (Not at all)</td>
                    <td>0/1 needed</td>
                    <td className="negative"><strong>STOP</strong></td>
                  </tr>
                </tbody>
              </table>

              <div className="formula-box negative-bg">
                <strong>Result after 2 items:</strong> Cluster C failed (0 endorsements, needed 1)<br />
                <strong>Classification:</strong> <span className="negative">NEGATIVE</span><br />
                <strong>Items saved:</strong> 18 out of 20 (90% reduction!)
              </div>
            </section>

            {/* Example: Positive */}
            <section>
              <h2>Example Session: Positive Result</h2>
              <p><strong>Patient:</strong> Significant PTSD symptoms</p>

              <table className="edu-table small-text">
                <thead>
                  <tr>
                    <th>Cluster</th>
                    <th>Items Administered</th>
                    <th>Key Responses</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="positive-row">
                    <td>C (Avoidance)</td>
                    <td>1 (Item 6)</td>
                    <td>Score: 3 (endorsed)</td>
                    <td className="positive">Met (1/1)</td>
                  </tr>
                  <tr className="positive-row">
                    <td>E (Arousal)</td>
                    <td>2 (Items 20, 17)</td>
                    <td>Scores: 4, 3 (both endorsed)</td>
                    <td className="positive">Met (2/2)</td>
                  </tr>
                  <tr className="positive-row">
                    <td>B (Intrusion)</td>
                    <td>1 (Item 4)</td>
                    <td>Score: 4 (endorsed)</td>
                    <td className="positive">Met (1/1)</td>
                  </tr>
                  <tr className="positive-row">
                    <td>D (Cognitions)</td>
                    <td>3 (Items 11, 13, 12)</td>
                    <td>Scores: 3, 2, 1 (2 endorsed)</td>
                    <td className="positive">Met (2/2)</td>
                  </tr>
                </tbody>
              </table>

              <div className="formula-box positive-bg">
                <strong>Total items administered:</strong> 7 out of 20<br />
                <strong>Classification:</strong> <span className="positive">POSITIVE</span><br />
                <strong>Items saved:</strong> 13 (65% reduction)
              </div>
            </section>

            {/* Summary */}
            <section>
              <h2>Summary: Key Takeaways</h2>

              <div className="definition-box">
                <ol>
                  <li><strong>Countdown Method:</strong> Stop when result is mathematically certain</li>
                  <li><strong>Cluster Thresholds:</strong> B{'\u2265'}1, C{'\u2265'}1, D{'\u2265'}2, E{'\u2265'}2 (all must be met)</li>
                  <li><strong>Optimal Order:</strong> C - E - B - D (not standard order!)</li>
                  <li><strong>Item Ordering:</strong> Present high-mean items first within clusters</li>
                  <li><strong>Efficiency:</strong> Average 2.7 items vs. 20 (~86% reduction)</li>
                  <li><strong>Accuracy:</strong> Same classification as full PCL-5</li>
                </ol>
              </div>
            </section>

            {/* References */}
            <section>
              <h2>References</h2>

              <div style={{ fontSize: '0.85em', textAlign: 'left' }}>
                <p><strong>Primary Source:</strong></p>
                <p style={{ marginLeft: '20px' }}>
                  Finkelman, M. D., Smits, N., Kim, W., & Riley, B. (2017).
                  Item ordering and computerized classification tests with cluster-based scoring:
                  An investigation of the countdown method.
                  <em> Psychological Assessment, 29</em>(9), 1129-1138.
                </p>

                <p><strong>PCL-5 Original Development:</strong></p>
                <p style={{ marginLeft: '20px' }}>
                  Weathers, F. W., Litz, B. T., Keane, T. M., Palmieri, P. A., Marx, B. P., &
                  Schnurr, P. P. (2013). The PTSD Checklist for DSM-5 (PCL-5).
                  <em> National Center for PTSD</em>.
                </p>

                <p><strong>DSM-5 PTSD Criteria:</strong></p>
                <p style={{ marginLeft: '20px' }}>
                  American Psychiatric Association. (2013).
                  <em> Diagnostic and statistical manual of mental disorders</em> (5th ed.).
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>

      <div className="education-nav-hint">
        <p>Use arrow keys or click to navigate slides</p>
      </div>
    </div>
  );
}

export default Education;
