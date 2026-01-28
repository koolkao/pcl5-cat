# PCL-5 CAT Algorithm: Quick Reference for Clinicians

Based on: Finkelman et al. (2017), *Psychological Assessment*

---

## Overview

The PCL-5 CAT uses the **Countdown Method** (curtailment) to reduce respondent burden while maintaining classification accuracy. Instead of administering all 20 items, it terminates testing as soon as the result becomes mathematically certain.

---

## Key Parameters

| Parameter | Value |
|-----------|-------|
| Total Items | 20 |
| Response Scale | 0-4 (Not at all → Extremely) |
| Endorsement Threshold | Score ≥ 2 |
| Total Score Cutoff | 33 |
| Maximum Total Score | 80 |

---

## DSM-5 Symptom Clusters

| Cluster | Name | Items | Threshold | Description |
|---------|------|-------|-----------|-------------|
| **B** | Intrusion | 1-5 (5 items) | ≥ 1 endorsed | Re-experiencing trauma |
| **C** | Avoidance | 6-7 (2 items) | ≥ 1 endorsed | Avoiding reminders |
| **D** | Cognitions/Mood | 8-14 (7 items) | ≥ 2 endorsed | Negative thoughts/feelings |
| **E** | Arousal/Reactivity | 15-20 (6 items) | ≥ 2 endorsed | Hypervigilance, sleep issues |

**Positive Classification:** ALL four clusters must meet their thresholds.

---

## Optimal Cluster Order

**C → E → B → D**

(Not the standard order B, C, D, E!)

### Why This Order?

| Cluster | Items | % Negative | Rationale |
|---------|-------|------------|-----------|
| C | 2 | 89.2% | Shortest + highest negative rate |
| E | 6 | 73.5% | Second highest negative rate |
| B | 5 | 61.3% | Third |
| D | 7 | 68.9% | Longest cluster last |

Presenting Cluster C first allows ~89% of screenings to terminate after only 2 items.

---

## Mathematical Decision Rules

### Notation
- **e_k** = current endorsement count in cluster k
- **τ_k** = threshold for cluster k
- **n_k** = total items in cluster k
- **a_k** = items answered in cluster k

### Termination Conditions

**Cluster is POSITIVE when:**
```
e_k ≥ τ_k
```

**Cluster is DEFINITIVELY NEGATIVE when:**
```
e_k + (n_k - a_k) < τ_k
```
(Maximum possible endorsements < threshold)

**Test Terminates POSITIVE when:**
```
All clusters meet threshold: ∀k: e_k ≥ τ_k
```

**Test Terminates NEGATIVE when:**
```
Any cluster becomes definitively negative: ∃k where e_max_k < τ_k
```

---

## Item Ordering Within Clusters

Items are ordered by **mean score** (highest first) to maximize early positive termination.

### Cluster B (Intrusion)
| Order | Item | Content | Mean |
|-------|------|---------|------|
| 1 | 4 | Feeling upset when reminded | 2.01 |
| 2 | 1 | Disturbing memories | 1.89 |
| 3 | 5 | Physical reactions | 1.67 |
| 4 | 2 | Disturbing dreams | 1.45 |
| 5 | 3 | Reliving experience | 1.12 |

### Cluster C (Avoidance)
| Order | Item | Content | Mean |
|-------|------|---------|------|
| 1 | 6 | Avoiding memories/thoughts | 1.95 |
| 2 | 7 | Avoiding external reminders | 1.78 |

### Cluster D (Cognitions/Mood)
| Order | Item | Content | Mean |
|-------|------|---------|------|
| 1 | 11 | Negative feelings (fear, guilt) | 1.89 |
| 2 | 13 | Feeling distant from others | 1.78 |
| 3 | 12 | Loss of interest | 1.67 |
| 4 | 9 | Negative beliefs | 1.56 |
| 5 | 14 | Trouble with positive feelings | 1.45 |
| 6 | 10 | Blame | 1.34 |
| 7 | 8 | Trouble remembering | 1.23 |

### Cluster E (Arousal/Reactivity)
| Order | Item | Content | Mean |
|-------|------|---------|------|
| 1 | 20 | Sleep trouble | 2.12 |
| 2 | 17 | Being superalert/watchful | 1.95 |
| 3 | 19 | Difficulty concentrating | 1.89 |
| 4 | 18 | Easily startled | 1.78 |
| 5 | 15 | Irritable/aggressive | 1.56 |
| 6 | 16 | Risk-taking | 0.89 |

---

## Worked Examples

### Example 1: Negative Result (2 items)

| Step | Cluster | Item | Response | Endorsements | Status |
|------|---------|------|----------|--------------|--------|
| 1 | C | 6 | 1 (A little) | 0/1 | Continue |
| 2 | C | 7 | 0 (Not at all) | 0/1 | **STOP** |

**Result:** NEGATIVE (Cluster C cannot meet threshold)
**Items saved:** 18 of 20 (90% reduction)

### Example 2: Positive Result (7 items)

| Cluster | Items Used | Endorsements | Status |
|---------|------------|--------------|--------|
| C | 1 (Item 6 = 3) | 1/1 | ✓ Met |
| E | 2 (Items 20, 17) | 2/2 | ✓ Met |
| B | 1 (Item 4 = 4) | 1/1 | ✓ Met |
| D | 3 (Items 11, 13, 12) | 2/2 | ✓ Met |

**Result:** POSITIVE (All clusters met)
**Items saved:** 13 of 20 (65% reduction)

---

## Efficiency Gains

| Metric | Standard PCL-5 | PCL-5 CAT |
|--------|----------------|-----------|
| Items administered | 20 | 2.7 (average) |
| Time (estimated) | 5-10 min | 1-2 min |
| Classification accuracy | Baseline | Equivalent |

### By Cluster Order

| Order | Avg Items | Savings |
|-------|-----------|---------|
| Standard (B,C,D,E) | 5.35 | 73% |
| **Optimal (C,E,B,D)** | **2.70** | **86.5%** |
| Worst (D,B,E,C) | 6.57 | 67% |

---

## Clinical Decision Guide

### When to Use Cluster-Based Mode
- Primary care PTSD screening
- High-volume settings
- Binary classification needed (positive/negative)
- Maximum efficiency desired

### When to Use Total Score Mode
- Treatment monitoring
- Symptom severity assessment needed
- Research requiring continuous scores
- When full symptom profile matters

### When to Use Full PCL-5
- Detailed symptom profiling
- Establishing baseline before treatment
- Research protocols requiring complete data
- Patient preference for comprehensive assessment

---

## Algorithm Flowchart

```
START
  │
  ▼
FOR EACH CLUSTER (C → E → B → D):
  │
  ├─► Is threshold met? (endorsements ≥ τ)
  │     │
  │     YES → Skip remaining items, next cluster
  │     │
  │     NO → Can threshold still be reached?
  │            │
  │            YES → Administer next item (by mean↓)
  │            │      └─► Loop back
  │            │
  │            NO → STOP TEST → NEGATIVE
  │
  ▼
ALL CLUSTERS DONE
  │
  ├─► All positive? → POSITIVE
  │
  └─► Any negative? → NEGATIVE
```

---

## Total Score Mode (Alternative)

For symptom severity assessment:

**Termination Rules:**
- **Positive:** Current score ≥ 33
- **Negative:** Max possible score < 33
  - Formula: `max_score = current_score + (remaining_items × 4)`

**Example:**
- After 10 items: Score = 8
- Remaining items: 10
- Max possible: 8 + (10 × 4) = 48
- Since 48 ≥ 33, continue testing

---

## Key Formulas Summary

| Formula | Expression |
|---------|------------|
| Endorsement | E_i = 1 if x_i ≥ 2 |
| Cluster endorsements | e_k = Σ E_i for i in cluster k |
| Max possible endorsements | e_k^max = e_k + (n_k - a_k) |
| Cluster positive | e_k ≥ τ_k |
| Cluster definitively negative | e_k^max < τ_k |
| Total score cutoff | S ≥ 33 |

---

## References

1. Finkelman, M. D., Smits, N., Kim, W., & Riley, B. (2017). Item ordering and computerized classification tests with cluster-based scoring: An investigation of the countdown method. *Psychological Assessment, 29*(9), 1129-1138.

2. Weathers, F. W., et al. (2013). The PTSD Checklist for DSM-5 (PCL-5). National Center for PTSD.

3. American Psychiatric Association. (2013). *Diagnostic and statistical manual of mental disorders* (5th ed.).

---

## Implementation Files

- `src/logic/catEngine.js` - Core CAT algorithm
- `src/logic/scoring.js` - Scoring calculations
- `src/data/pcl5Items.js` - Item definitions and parameters
