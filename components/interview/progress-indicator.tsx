'use client'

import { Progress } from '@/components/ui/progress'
import { TOTAL_QUESTIONS } from '@/lib/interview-store'

interface ProgressIndicatorProps {
  currentQuestion: number
}

export function ProgressIndicator({ currentQuestion }: ProgressIndicatorProps) {
  const progress = (currentQuestion / TOTAL_QUESTIONS) * 100

  return (
    <div className="space-y-3 animate-fade-in-up">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground font-semibold">Interview Progress</span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full">
            {Math.min(currentQuestion, TOTAL_QUESTIONS)}/{TOTAL_QUESTIONS}
          </span>
        </div>
      </div>
      <div className="relative">
        <Progress 
          value={progress} 
          className="h-2.5 bg-secondary/50 rounded-full overflow-hidden shadow-sm" 
        />
        <div className="absolute top-0 left-0 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-md" style={{ width: `${progress}%`, transition: 'width 0.5s ease-out' }} />
      </div>
    </div>
  )
}
