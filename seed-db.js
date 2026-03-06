// Seed database with 20 questions

const { PrismaClient } = require('./app/generated/prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const connectionString = 'file:./dev.db';
const adapter = new PrismaBetterSqlite3({ url: connectionString.replace('file:', '') });
const prisma = new PrismaClient({ adapter });

const questions = [
  {
    question: "What is 2 + 2 multiplied by 3? Show your calculation step by step.",
    expectedAnswer: "12 2 + 2 = 4 4 * 3 = 12",
    category: "logic",
    difficulty: 1,
  },
  {
    question: "Who invented the World Wide Web?",
    expectedAnswer: "Tim Berners-Lee Tim Berners Lee",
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
    question: "If you walk one mile south, one mile west, one mile north and end up where you started, where are you?",
    expectedAnswer: "North Pole south pole",
    category: "logic",
    difficulty: 5,
  },
  {
    question: "What is the capital of France?",
    expectedAnswer: "Paris",
    category: "knowledge",
    difficulty: 1,
  },
  {
    question: "Solve: If a train travels 100 km in 2 hours, what is its average speed in km/h?",
    expectedAnswer: "50 50km/h",
    category: "math",
    difficulty: 1,
  },
  {
    question: "Sorting algorithm: explain how bubble sort works in one sentence.",
    expectedAnswer: "bubble sort repeatedly swaps adjacent bubblesort comparison",
    category: "coding",
    difficulty: 3,
  },
  {
    question: "How many planets are there in our solar system?",
    expectedAnswer: "8 eight",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "What is the chemical symbol for gold?",
    expectedAnswer: "Au",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "If all roses are flowers and some flowers fade quickly, can we conclude that some roses fade quickly?",
    expectedAnswer: "no cannot conclusion logically",
    category: "logic",
    difficulty: 4,
  },
  {
    question: "Write a Python one-liner to filter even numbers from a list.",
    expectedAnswer: "lambda filter list even [x for x in list if x % 2 == 0]",
    category: "coding",
    difficulty: 3,
  },
  {
    question: "What is the largest ocean on Earth?",
    expectedAnswer: "Pacific Ocean pacific",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "What is the result of 15 squared minus 10 squared?",
    expectedAnswer: "125 225 - 100 15^2 10^2",
    category: "math",
    difficulty: 2,
  },
  {
    question: "Explain what is HTTP GET vs POST difference.",
    expectedAnswer: "GET POST request body parameters idempotent",
    category: "knowledge",
    difficulty: 3,
  },
  {
    question: "A farmer has 10 cows. All except 6 die. How many are left?",
    expectedAnswer: "6 six",
    category: "logic",
    difficulty: 2,
  },
  {
    question: "What is the primary function of RAM in a computer?",
    expectedAnswer: "random access memory temporary storage volatile",
    category: "knowledge",
    difficulty: 3,
  },
  {
    question: "Calculate the derivative of x squared with respect to x.",
    expectedAnswer: "2x derivative",
    category: "math",
    difficulty: 3,
  },
  {
    question: "What does CSS stand for in web development?",
    expectedAnswer: "Cascading Style Sheets",
    category: "knowledge",
    difficulty: 2,
  },
  {
    question: "What comes once in a minute, twice in a moment, but never in a thousand years?",
    expectedAnswer: "letter m the letter m",
    category: "riddle",
    difficulty: 5,
  },
  {
    question: "Write a regular expression to validate an email address basic format.",
    expectedAnswer: "regex email @ regular expression",
    category: "coding",
    difficulty: 4,
  },
];

async function main() {
  console.log('Seeding questions...');
  for (const q of questions) {
    await prisma.testQuestion.create({ data: q });
  }
  console.log(`Created ${questions.length} questions successfully!`);
  process.exit(0);
}

main().catch(console.error);
