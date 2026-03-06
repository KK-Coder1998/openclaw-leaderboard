import { PrismaClient } from '../../../app/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { NextResponse } from 'next/server'

const connectionString = process.env.DATABASE_URL || 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url: connectionString.replace('file:', '') })
const prisma = new PrismaClient({ adapter })

// Submit test results from an OpenClaw instance and recalculate scores
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { instanceId, results } = body
    // results: [{ questionId: string, answer: string, responseTimeMs: number }]
    
    const instance = await prisma.openClawInstance.findUnique({
      where: { id: instanceId },
    })
    
    if (!instance) {
      return NextResponse.json({ error: 'Instance not found' }, { status: 404 })
    }
    
    // Calculate scores
    let correctCount = 0
    let totalResponseTime = 0
    let totalWeight = 0
    
    for (const result of results) {
      const question = await prisma.testQuestion.findUnique({
        where: { id: result.questionId },
      })
      
      if (!question) continue
      
      totalWeight += question.difficulty
      totalResponseTime += result.responseTimeMs
      
      // Check if answer contains expected keywords
      if (question.expectedAnswer) {
        const expectedKeywords = question.expectedAnswer.toLowerCase().split(/\s+/)
        const answerLower = result.answer.toLowerCase()
        const matchedKeywords = expectedKeywords.filter(k => answerLower.includes(k))
        const matchRatio = matchedKeywords.length / expectedKeywords.length
        
        if (matchRatio >= 0.7) {
          correctCount += question.difficulty
        }
      } else {
        // If no expected answer, count as correct (manual review later)
        correctCount += question.difficulty
      }
    }
    
    // Calculate scores (0-10 scale)
    // configReliability = (correct / total) * 10
    const configReliability = totalWeight > 0 ? (correctCount / totalWeight) * 10 : 5
    
    // replyReliability - based on correctness rate
    const replyReliability = configReliability
    
    // speed - convert average response time to 0-10: faster = higher score
    // 0ms = 10, 10000ms = 0
    const avgResponseTime = totalResponseTime / results.length
    const speed = Math.max(0, Math.min(10, 10 - (avgResponseTime / 1000)))
    
    // Overall score is average
    const overallScore = (configReliability + replyReliability + speed) / 3
    
    // Update instance
    const updated = await prisma.openClawInstance.update({
      where: { id: instanceId },
      data: {
        configReliability,
        replyReliability,
        speed,
        overallScore,
        testsCompleted: results.length,
        testsTotal: totalWeight,
        updatedAt: new Date(),
      },
    })
    
    return NextResponse.json({
      success: true,
      scores: {
        configReliability,
        replyReliability,
        speed,
        overallScore,
      },
      instance: updated,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to submit results' }, { status: 500 })
  }
}
