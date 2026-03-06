import { PrismaClient } from '../../../app/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { NextResponse } from 'next/server'
import { randomInt } from 'crypto'

const connectionString = process.env.DATABASE_URL || 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url: connectionString.replace('file:', '') })
const prisma = new PrismaClient({ adapter })

// Get random active test questions for an instance to test
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const count = parseInt(searchParams.get('count') || '10')
    
    const allQuestions = await prisma.testQuestion.findMany({
      where: { isActive: true },
    })
    
    // Shuffle and take N questions
    const shuffled = allQuestions.sort(() => 0.5 - Math.random())
    const selected = shuffled.slice(0, Math.min(count, allQuestions.length))
    
    // Return only question and category, don't send expected answer
    const result = selected.map(q => ({
      id: q.id,
      question: q.question,
      category: q.category,
      difficulty: q.difficulty,
    }))
    
    return NextResponse.json(result)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 })
  }
}

// Add a new test question (admin)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const question = await prisma.testQuestion.create({
      data: {
        question: body.question,
        expectedAnswer: body.expectedAnswer,
        category: body.category,
        difficulty: body.difficulty || 3,
      },
    })
    return NextResponse.json(question)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 })
  }
}
