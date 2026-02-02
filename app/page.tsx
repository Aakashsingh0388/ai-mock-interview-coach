'use client'

import { useState, useCallback } from 'react'
import { LandingScreen } from '@/components/interview/landing-screen'
import { NameEntry } from '@/components/interview/name-entry'
import { GreetingChat } from '@/components/interview/greeting-chat'
import { RoleSelection } from '@/components/interview/role-selection'
import { InterviewChat } from '@/components/interview/interview-chat'
import { GeneratingFeedback } from '@/components/interview/generating-feedback'
import { EvaluationDashboard } from '@/components/interview/evaluation-dashboard'
import type { InterviewPhase, Role, EvaluationResult, AnswerRecord } from '@/lib/interview-store'

export default function Home() {
  const [phase, setPhase] = useState<InterviewPhase>('landing')
  const [userName, setUserName] = useState('')
  const [role, setRole] = useState<Role | null>(null)
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleStart = useCallback(() => {
    setPhase('name-entry')
  }, [])

  const handleNameSubmit = useCallback((name: string) => {
    setUserName(name)
    setPhase('greeting')
  }, [])

  const handleGreetingComplete = useCallback(() => {
    setPhase('role-selection')
  }, [])

  const handleRoleSelect = useCallback((selectedRole: Role) => {
    setRole(selectedRole)
    setPhase('interview')
  }, [])

  const handleInterviewComplete = useCallback(async (answers: AnswerRecord[]) => {
    setPhase('generating-feedback')
    setError(null)
    
    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, answers }),
      })
      
      const data = await response.json()
      
      if (data.success && data.evaluation) {
        setEvaluation(data.evaluation)
        setPhase('evaluation')
      } else {
        // Use fallback evaluation if AI fails
        setEvaluation(data.evaluation || {
          overallScore: 50,
          strengths: ['Completed the interview'],
          weaknesses: ['Unable to fully evaluate'],
          improvements: ['Please try again'],
          roleReadiness: 'Unable to assess'
        })
        setError(data.error || 'Evaluation completed with limited feedback')
        setPhase('evaluation')
      }
    } catch (err) {
      console.error('Evaluation error:', err)
      // Fallback for network errors
      setEvaluation({
        overallScore: 50,
        strengths: ['Completed all interview questions'],
        weaknesses: ['Unable to connect to evaluation service'],
        improvements: ['Please check your connection and try again'],
        roleReadiness: 'Unable to assess'
      })
      setError('Evaluation unavailable. Please try again later.')
      setPhase('evaluation')
    }
  }, [role])

  const handleRestart = useCallback(() => {
    setPhase('landing')
    setUserName('')
    setRole(null)
    setEvaluation(null)
    setError(null)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {phase === 'landing' && (
        <LandingScreen onStart={handleStart} />
      )}
      
      {phase === 'name-entry' && (
        <NameEntry onSubmit={handleNameSubmit} />
      )}
      
      {phase === 'greeting' && (
        <GreetingChat 
          userName={userName} 
          onComplete={handleGreetingComplete} 
        />
      )}
      
      {phase === 'role-selection' && (
        <RoleSelection userName={userName} onSelect={handleRoleSelect} />
      )}
      
      {phase === 'interview' && role && (
        <InterviewChat 
          userName={userName} 
          role={role} 
          onComplete={handleInterviewComplete}
        />
      )}
      
      {phase === 'generating-feedback' && (
        <GeneratingFeedback />
      )}
      
      {phase === 'evaluation' && evaluation && role && (
        <>
          {error && (
            <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-2 text-center text-sm">
              {error}
            </div>
          )}
          <EvaluationDashboard 
            evaluation={evaluation}
            userName={userName}
            role={role}
            onRestart={handleRestart}
          />
        </>
      )}
    </main>
  )
}
