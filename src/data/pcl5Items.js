// PCL-5 (PTSD Checklist for DSM-5) Items
// All 20 items with cluster assignments per DSM-5 criteria

export const PCL5_ITEMS = [
  // Cluster B: Intrusion symptoms (items 1-5)
  {
    id: 1,
    text: "Repeated, disturbing, and unwanted memories of the stressful experience?",
    cluster: "B",
    meanScore: 1.89 // For within-cluster ordering (most endorsed first)
  },
  {
    id: 2,
    text: "Repeated, disturbing dreams of the stressful experience?",
    cluster: "B",
    meanScore: 1.45
  },
  {
    id: 3,
    text: "Suddenly feeling or acting as if the stressful experience were actually happening again (as if you were actually back there reliving it)?",
    cluster: "B",
    meanScore: 1.12
  },
  {
    id: 4,
    text: "Feeling very upset when something reminded you of the stressful experience?",
    cluster: "B",
    meanScore: 2.01
  },
  {
    id: 5,
    text: "Having strong physical reactions when something reminded you of the stressful experience (for example, heart pounding, trouble breathing, sweating)?",
    cluster: "B",
    meanScore: 1.67
  },

  // Cluster C: Avoidance symptoms (items 6-7)
  {
    id: 6,
    text: "Avoiding memories, thoughts, or feelings related to the stressful experience?",
    cluster: "C",
    meanScore: 1.95
  },
  {
    id: 7,
    text: "Avoiding external reminders of the stressful experience (for example, people, places, conversations, activities, objects, or situations)?",
    cluster: "C",
    meanScore: 1.78
  },

  // Cluster D: Negative alterations in cognitions and mood (items 8-14)
  {
    id: 8,
    text: "Trouble remembering important parts of the stressful experience?",
    cluster: "D",
    meanScore: 1.23
  },
  {
    id: 9,
    text: "Having strong negative beliefs about yourself, other people, or the world (for example, having thoughts such as: I am bad, there is something seriously wrong with me, no one can be trusted, the world is completely dangerous)?",
    cluster: "D",
    meanScore: 1.56
  },
  {
    id: 10,
    text: "Blaming yourself or someone else for the stressful experience or what happened after it?",
    cluster: "D",
    meanScore: 1.34
  },
  {
    id: 11,
    text: "Having strong negative feelings such as fear, horror, anger, guilt, or shame?",
    cluster: "D",
    meanScore: 1.89
  },
  {
    id: 12,
    text: "Loss of interest in activities that you used to enjoy?",
    cluster: "D",
    meanScore: 1.67
  },
  {
    id: 13,
    text: "Feeling distant or cut off from other people?",
    cluster: "D",
    meanScore: 1.78
  },
  {
    id: 14,
    text: "Trouble experiencing positive feelings (for example, being unable to feel happiness or have loving feelings for people close to you)?",
    cluster: "D",
    meanScore: 1.45
  },

  // Cluster E: Alterations in arousal and reactivity (items 15-20)
  {
    id: 15,
    text: "Irritable behavior, angry outbursts, or acting aggressively?",
    cluster: "E",
    meanScore: 1.56
  },
  {
    id: 16,
    text: "Taking too many risks or doing things that could cause you harm?",
    cluster: "E",
    meanScore: 0.89
  },
  {
    id: 17,
    text: "Being \"superalert\" or watchful or on guard?",
    cluster: "E",
    meanScore: 1.95
  },
  {
    id: 18,
    text: "Feeling jumpy or easily startled?",
    cluster: "E",
    meanScore: 1.78
  },
  {
    id: 19,
    text: "Having difficulty concentrating?",
    cluster: "E",
    meanScore: 1.89
  },
  {
    id: 20,
    text: "Trouble falling or staying asleep?",
    cluster: "E",
    meanScore: 2.12
  }
];

// Cluster definitions per DSM-5 criteria
// An item is "endorsed" if score >= 2 (Moderately or higher)
export const CLUSTERS = {
  B: {
    name: "Intrusion",
    fullName: "Intrusion symptoms",
    items: [1, 2, 3, 4, 5],
    threshold: 1,  // Need at least 1 endorsed
    description: "Re-experiencing the traumatic event"
  },
  C: {
    name: "Avoidance",
    fullName: "Avoidance symptoms",
    items: [6, 7],
    threshold: 1,  // Need at least 1 endorsed
    description: "Avoiding reminders of the trauma"
  },
  D: {
    name: "Cognitions/Mood",
    fullName: "Negative alterations in cognitions and mood",
    items: [8, 9, 10, 11, 12, 13, 14],
    threshold: 2,  // Need at least 2 endorsed
    description: "Negative thoughts and feelings"
  },
  E: {
    name: "Arousal/Reactivity",
    fullName: "Alterations in arousal and reactivity",
    items: [15, 16, 17, 18, 19, 20],
    threshold: 2,  // Need at least 2 endorsed
    description: "Changes in arousal and reactivity"
  }
};

// Optimal cluster order per Finkelman et al. findings
// C → E → B → D provides most efficient early termination
export const OPTIMAL_CLUSTER_ORDER = ["C", "E", "B", "D"];

// Response options for each item (0-4 Likert scale)
export const RESPONSE_OPTIONS = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "A little bit" },
  { value: 2, label: "Moderately" },
  { value: 3, label: "Quite a bit" },
  { value: 4, label: "Extremely" }
];

// Endorsement threshold (score >= 2 counts as endorsed)
export const ENDORSEMENT_THRESHOLD = 2;

// Total score cutoff for provisional PTSD diagnosis
export const TOTAL_SCORE_CUTOFF = 33;

// Maximum possible total score (20 items × 4 max score)
export const MAX_TOTAL_SCORE = 80;
