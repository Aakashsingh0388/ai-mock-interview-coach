import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'
import { google } from 'some-google-api-package' // Declare the google variable here
import type { AnswerRecord, EvaluationResult } from '@/lib/interview-store'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export const maxDuration = 60

// This is the ONLY endpoint that uses AI
// Called exactly ONCE at the end of the interview

export async function POST(req: Request) {
  try {
    const { role, answers } = await req.json() as {
      role: string
      answers: AnswerRecord[]
    }

    // Format Q&A for evaluation
    const qaText = answers.map((a, i) => 
      `Question ${i + 1}: ${a.question}\nAnswer: ${a.answer}`
    ).join('\n\n')

    const prompt = `You are an interview evaluator. Be honest, practical, and concise. Do NOT be motivational or overly positive.

Role being interviewed for: ${role}

Interview Questions and Answers:
${qaText}

Evaluate this candidate and respond with ONLY valid JSON in this exact format (no markdown, no extra text):
{
  "overallScore": <number from 0 to 100>,
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2", "weakness 3"],
  "improvements": ["specific improvement 1", "specific improvement 2", "specific improvement 3"],
  "roleReadiness": "<one of: Not Ready | Needs Significant Improvement | Developing | Interview Ready | Strong Candidate>"
}

Evaluation criteria:
- Overall Score: Based on technical accuracy, depth of answers, communication clarity
- Strengths: What the candidate did well (be specific)
- Weaknesses: What needs improvement (be specific and honest)
- Improvements: Actionable next steps to improve
- Role Readiness: Honest assessment for this specific role

Be critical. An average candidate should score around 50-60. Only exceptional candidates score above 80.`

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt,
      temperature: 0.3,
      maxTokens: 1000,
    })

    // Parse the JSON response
    let evaluation: EvaluationResult
    
    try {
      // Clean the response - remove markdown code blocks if present
      const cleanedText = text
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim()
      
      evaluation = JSON.parse(cleanedText)
    } catch (parseError) {
      console.error('Failed to parse AI response:', text)
      // Return fallback evaluation
      evaluation = {
        overallScore: 50,
        strengths: ['Completed the interview', 'Attempted all questions'],
        weaknesses: ['Unable to fully evaluate responses', 'Consider retaking the interview'],
        improvements: ['Practice more detailed answers', 'Review core concepts for this role'],
        roleReadiness: 'Needs Significant Improvement'
      }
    }

    return Response.json({ success: true, evaluation })
    
  } catch (error) {
    console.error('Evaluation error:', error)
    
    // Fallback response if AI fails (quota exceeded, etc.)
    return Response.json({ 
      success: false, 
      error: 'Evaluation unavailable. Please try again later.',
      evaluation: {
        overallScore: 0,
        strengths: ['Interview completed'],
        weaknesses: ['Unable to evaluate at this time'],
        improvements: ['Please retry evaluation'],
        roleReadiness: 'Unable to assess'
      }
    }, { status: 500 })
  }
}
