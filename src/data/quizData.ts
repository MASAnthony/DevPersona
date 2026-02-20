export interface QuizOption {
  text: string;
  type: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "How do you approach debugging?",
    options: [
      { text: "Log everything", type: "Analytical" },
      { text: "Visualize the flow", type: "Architect" },
      { text: "Ask teammates", type: "Collaborator" },
      { text: "Experiment fast", type: "Explorer" }
    ]
  },
  {
    id: 2,
    question: "What excites you most?",
    options: [
      { text: "Clean code", type: "Analytical" },
      { text: "System design", type: "Architect" },
      { text: "Team success", type: "Collaborator" },
      { text: "Trying new tech", type: "Explorer" }
    ]
  },
  {
    id: 3,
    question: "Which tool do you prefer?",
    options: [
      { text: "Debugger/Profiler", type: "Analytical" },
      { text: "Whiteboard/Diagrams", type: "Architect" },
      { text: "Slack/Zoom", type: "Collaborator" },
      { text: "New CLI/Beta features", type: "Explorer" }
    ]
  },
  {
    id: 4,
    question: "How do you handle a new feature request?",
    options: [
      { text: "Analyze requirements logic", type: "Analytical" },
      { text: "Plan the structure first", type: "Architect" },
      { text: "Discuss with the team", type: "Collaborator" },
      { text: "Prototype immediately", type: "Explorer" }
    ]
  },
  {
    id: 5,
    question: "What is your coding style?",
    options: [
      { text: "Optimized & efficient", type: "Analytical" },
      { text: "Modular & scalable", type: "Architect" },
      { text: "Readable & maintainable", type: "Collaborator" },
      { text: "Creative & experimental", type: "Explorer" }
    ]
  }
];
