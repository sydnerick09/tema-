export const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    type: 'sentence-structure',
    question: 'Which sentence is grammatically correct?',
    options: [
      'The team are working on the project.',
      'The team is working on the project.',
      'The team were working on the project.',
      'The team working on the project.',
    ],
    correct: 1,
  },
  {
    id: 2,
    type: 'classification',
    question: 'Which category best describes: "The stock market crashed by 10% today"?',
    options: ['Sports', 'Technology', 'Finance', 'Entertainment'],
    correct: 2,
  },
  {
    id: 3,
    type: 'spelling',
    question: 'Which word is spelled correctly?',
    options: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodaion'],
    correct: 1,
  },
  {
    id: 4,
    type: 'pattern',
    question: 'What comes next in the sequence: 2, 6, 18, 54, ___?',
    options: ['108', '162', '216', '270'],
    correct: 1,
  },
  {
    id: 5,
    type: 'sentiment',
    question: 'What is the sentiment of: "I absolutely love this product, it exceeded all my expectations!"?',
    options: ['Negative', 'Neutral', 'Mixed', 'Positive'],
    correct: 3,
  },
]

export const PLANS = [
  {
    id: 'beginner',
    name: 'Beginner',
    price: 110,
    maxEarnings: 800,
    color: '#4ade80',
    features: ['Access to all 50 tasks', 'M-Pesa withdrawal', 'Basic analytics', 'Email support'],
  },
  {
    id: 'average',
    name: 'Average Skilled',
    price: 130,
    maxEarnings: 1500,
    color: '#60a5fa',
    features: ['Access to all 50 tasks', 'Priority M-Pesa withdrawal', 'Advanced analytics', 'Priority support'],
  },
  {
    id: 'expert',
    name: 'Expert',
    price: 150,
    maxEarnings: 2000,
    color: '#f59e0b',
    popular: true,
    features: ['Access to all 50 tasks', 'Instant withdrawal', 'Expert analytics', '24/7 support', 'Bonus multiplier'],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 200,
    maxEarnings: 4000,
    color: '#c084fc',
    features: ['Access to all 50 tasks', 'Instant withdrawal', 'Elite analytics', 'Dedicated manager', '2x bonus multiplier', 'Early access'],
  },
]
