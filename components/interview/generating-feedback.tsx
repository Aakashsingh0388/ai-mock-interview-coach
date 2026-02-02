'use client'

import { useEffect, useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'

interface GeneratingFeedbackProps {
  onError?: (message: string) => void
}

const LOADING_MESSAGES = [
  '🧠 Analyzing your responses...',
  '💻 Evaluating technical knowledge...',
  '🗣️ Assessing communication skills...',
  '⭐ Identifying strengths...',
  '🎯 Finding areas for improvement...',
  '✨ Preparing your detailed feedback...',
]

export function GeneratingFeedback({ onError }: GeneratingFeedbackProps) {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-indigo-500/5 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-md animate-fade-in-up">
        {/* Loader */}
        <div className="relative h-24 flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 animate-pulse"></div>
          <div className="absolute w-20 h-20 rounded-full border-2 border-transparent border-t-indigo-500 border-r-purple-500 animate-spin"></div>
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-gradient animate-gradient">
            Generating Your Feedback
          </h2>
          <p className="text-muted-foreground/80 text-lg font-medium h-6 flex items-center justify-center transition-all duration-500">
            {LOADING_MESSAGES[messageIndex]}
          </p>
        </div>
        
        {/* Animated Progress Dots */}
        <div className="flex justify-center gap-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              style={{ 
                animation: `pulse 1.5s ease-in-out infinite`,
                animationDelay: `${i * 150}ms`
              }}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"
            style={{
              animation: 'shimmer 2s infinite',
              backgroundSize: '200% 100%',
            }}
          ></div>
        </div>
        
        <p className="text-xs text-muted-foreground/70 max-w-xs mx-auto leading-relaxed">
          <span className="inline-block mr-1">🤖</span> Our AI is analyzing your technical depth, communication clarity, and problem-solving approach
        </p>
      </div>
    </div>
  )
}
