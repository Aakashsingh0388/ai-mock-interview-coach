'use client'

import React from "react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import type { EvaluationResult, Role } from '@/lib/interview-store'
import { 
  Trophy, 
  AlertTriangle, 
  Lightbulb, 
  RotateCcw,
  Target,
  CheckCircle,
  XCircle
} from 'lucide-react'

interface EvaluationDashboardProps {
  evaluation: EvaluationResult
  userName: string
  role: Role
  onRestart: () => void
}

export function EvaluationDashboard({ 
  evaluation, 
  userName, 
  role, 
  onRestart 
}: EvaluationDashboardProps) {
  const score = evaluation.overallScore

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e' // green
    if (score >= 60) return '#eab308' // yellow  
    if (score >= 40) return '#f97316' // orange
    return '#ef4444' // red
  }

  // Get readiness badge color
  const getReadinessBadgeColor = (readiness: string) => {
    if (readiness.includes('Strong') || readiness.includes('Ready')) return 'bg-green-500/20 text-green-400'
    if (readiness.includes('Developing')) return 'bg-yellow-500/20 text-yellow-400'
    if (readiness.includes('Needs')) return 'bg-orange-500/20 text-orange-400'
    return 'bg-red-500/20 text-red-400'
  }

  const scoreColor = getScoreColor(score)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-indigo-500/5 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8 animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Interview <span className="text-gradient">Complete</span>
          </h1>
          <p className="text-lg text-muted-foreground/80">
            Performance evaluation for <span className="font-semibold text-foreground">{userName}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Role: <span className="font-semibold text-accent">{role}</span>
          </p>
        </div>

        {/* Overall Score Card */}
        <div className="animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <Card className="bg-gradient-to-br from-card/80 to-card/40 border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 pointer-events-none" />
            <CardContent className="p-8 relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left flex-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-2">
                    Overall Performance
                  </p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span 
                      className="text-7xl font-black transition-all duration-300"
                      style={{ color: scoreColor }}
                    >
                      {score}
                    </span>
                    <span className="text-3xl text-muted-foreground/60">/100</span>
                  </div>
                  <Progress 
                    value={score} 
                    className="h-3 w-full md:w-96 rounded-full overflow-hidden shadow-md"
                    style={{ 
                      '--progress-background': scoreColor 
                    } as React.CSSProperties}
                  />
                </div>
                
                <div className="text-center md:text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-3">Role Readiness</p>
                  <Badge 
                    className={`text-sm px-6 py-3 shadow-lg transition-all duration-300 ${getReadinessBadgeColor(evaluation.roleReadiness)}`}
                  >
                    <Target className="w-5 h-5 mr-2" />
                    <span className="font-semibold">{evaluation.roleReadiness}</span>
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Strengths and Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <Card className="h-full bg-gradient-to-br from-green-500/5 to-transparent border-green-500/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-green-500/20 shadow-md">
                    <Trophy className="w-6 h-6 text-green-500" />
                  </div>
                  <CardTitle className="text-foreground text-xl">Strengths</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {evaluation.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20 hover:bg-green-500/15 transition-all duration-300">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Weaknesses */}
          <div className="animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <Card className="h-full bg-gradient-to-br from-orange-500/5 to-transparent border-orange-500/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-orange-500/20 shadow-md">
                    <AlertTriangle className="w-6 h-6 text-orange-500" />
                  </div>
                  <CardTitle className="text-foreground text-xl">Areas to Improve</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {evaluation.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 hover:bg-orange-500/15 transition-all duration-300">
                      <XCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Improvement Suggestions */}
        <div className="animate-scale-in" style={{ animationDelay: '0.4s' }}>
          <Card className="bg-gradient-to-br from-blue-500/5 to-transparent border-blue-500/20 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/20 shadow-md">
                  <Lightbulb className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-foreground text-xl">What to Improve Next</CardTitle>
                  <CardDescription className="text-muted-foreground/80">
                    Actionable steps to enhance your interview performance
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {evaluation.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-secondary/50 to-transparent border border-border/50 hover:from-secondary/70 transition-all duration-300 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-all duration-300">
                      <span className="text-sm font-bold text-white">{index + 1}</span>
                    </div>
                    <span className="text-foreground font-medium leading-relaxed pt-0.5">{improvement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Restart Button */}
        <div className="flex justify-center pt-6 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Button 
            onClick={onRestart}
            size="lg"
            className="text-lg px-8 py-6 font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 btn-glow shadow-lg transition-all duration-300"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Start New Interview
          </Button>
        </div>
      </div>
    </div>
  )
}
