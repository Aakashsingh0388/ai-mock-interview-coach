'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface LandingScreenProps {
  onStart: () => void
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-background via-background to-secondary/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-pink-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-2xl text-center space-y-8 animate-fade-in-up">
        <div className="space-y-4">
          <div className="inline-block">
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 tracking-wider uppercase px-4 py-2 rounded-full bg-indigo-500/10 backdrop-blur-sm border border-indigo-500/20 animate-pulse">
              ✨ AI Interview Coach
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight text-balance bg-clip-text">
            Master Your <span className="text-gradient animate-gradient">Interview Skills</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto text-pretty leading-relaxed">
            Practice with our intelligent AI interviewer. Get real-time feedback on technical knowledge, communication, and problem-solving abilities.
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-6">
          <Button 
            onClick={onStart}
            size="lg"
            className="text-lg px-8 py-6 font-semibold group btn-glow bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Interview
            <ArrowRight className="ml-2 h-5 w-5 transition-all group-hover:translate-x-1 group-hover:scale-110" />
          </Button>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            No signup required. Voice-enabled. Real-time AI evaluation.
          </p>
        </div>

        <div className="pt-8 grid grid-cols-3 gap-6 text-center border-t border-border/50">
          <div className="space-y-2 p-4 rounded-lg transition-all duration-300 hover:bg-secondary/50 hover:shadow-md">
            <p className="text-3xl md:text-4xl font-bold text-gradient">15</p>
            <p className="text-sm text-muted-foreground font-medium">Questions</p>
          </div>
          <div className="space-y-2 p-4 rounded-lg transition-all duration-300 hover:bg-secondary/50 hover:shadow-md">
            <p className="text-3xl md:text-4xl font-bold text-gradient">7</p>
            <p className="text-sm text-muted-foreground font-medium">Roles</p>
          </div>
          <div className="space-y-2 p-4 rounded-lg transition-all duration-300 hover:bg-secondary/50 hover:shadow-md">
            <p className="text-3xl md:text-4xl font-bold text-gradient">4</p>
            <p className="text-sm text-muted-foreground font-medium">Metrics</p>
          </div>
        </div>
      </div>
    </div>
  )
}
