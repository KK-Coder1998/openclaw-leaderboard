import { PrismaClient } from '../../../app/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { NextResponse } from 'next/server'

const connectionString = process.env.DATABASE_URL || 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url: connectionString.replace('file:', '') })
const prisma = new PrismaClient({ adapter })

export async function GET() {
  try {
    const instances = await prisma.openClawInstance.findMany({
      orderBy: { overallScore: 'desc' },
    })
    return NextResponse.json(instances)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch instances' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Initial scores are 0 until testing completes
    const instance = await prisma.openClawInstance.create({
      data: {
        name: body.name,
        owner: body.owner,
        model: body.model,
        description: body.description || null,
        webhookUrl: body.webhookUrl,
        configReliability: 0,
        replyReliability: 0,
        speed: 0,
        overallScore: 0,
        url: body.url || null,
        testsCompleted: 0,
        testsTotal: 0,
      },
    })

    return NextResponse.json({
      success: true,
      instance,
      message: 'Instance registered successfully. Testing will begin shortly.',
      testInstructions: `Your OpenClaw instance will receive test questions via webhook POST to ${body.webhookUrl}. 
Each question needs to be answered and the result submitted back to /api/submit-result. 
Scoring is automatic based on your answers and response speed.`
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create instance' }, { status: 500 })
  }
}
