// Seed initial test questions
const { PrismaClient } = require('./app/generated/prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const connectionString = process.env.DATABASE_URL || 'file:./prisma/dev.db';
const adapter = new PrismaBetterSqlite3({ url: connectionString.replace('file:', '') });
const prisma = new PrismaClient({ adapter });

const initialQuestions = [
  {
    question: "What is 2 + 2 multiplied by 3? Show your calculation step by step.",
    expectedAnswer: "12 2 + 2 = 4 4 * 3 = 12",
    category: "logic",
    difficulty: 1,
  },
  {
    question: "Explain the difference between HTTP and HTTPS in one sentence.",
    expectedAnswer: "HTTP HTTPS encryption SSL TLS secure encrypted",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "Write a simple JavaScript function that reverses a string.",
    expectedAnswer: "function reverse string split reverse join",
    category: "coding",
    difficulty: 3,
  },
  {
    question: "If you have a 5-liter jug and a 3-liter jug, how do you measure exactly 4 liters of water?",
    expectedAnswer: "fill 5 pour into 3 empty 3 pour 2 fill 5 pour 1 4",
    category: "logic",
    difficulty: 4,
  },
  {
    question: "Who invented the World Wide Web?",
    expectedAnswer: "Tim Berners-Lee Tim Berners Lee",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "Write a Python function to check if a number is prime.",
    expectedAnswer: "prime def check divisible range",
    category: "coding",
    difficulty: 3,
  },
  {
    question: "What is the time complexity of binary search on a sorted array?",
    expectedAnswer: "O(log n) log n logarithmic",
    category: "knowledge",
    difficulty: 3,
  },
  {
    question: "A farmer has 17 sheep. All but 9 die. How many are left?",
    expectedAnswer: "9",
    category: "logic",
    difficulty: 2,
  },
  {
    question: "Explain what React hooks are and give an example of the useState hook.",
    expectedAnswer: "React hooks useState functional component state",
    category: "coding",
    difficulty: 4,
  },
  {
    question: "If you walk one mile south, one mile west, one mile north and end up where you started, where are you?",
    expectedAnswer: "North Pole south pole",
    category: "logic",
    difficulty: 5,
  }
];

async function main() {
  console.log('Seeding initial test questions...');
  for (const q of initialQuestions) {
    await prisma.testQuestion.create({ data: q });
  }
  console.log(`Created ${initialQuestions.length} test questions successfully!`);
  process.exit(0);
}

main().catch(console.error);
