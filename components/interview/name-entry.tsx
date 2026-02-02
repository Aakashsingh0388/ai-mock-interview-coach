'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowRight, User } from 'lucide-react'

interface NameEntryProps {
  onSubmit: (name: string) => void
}

export function NameEntry({ onSubmit }: NameEntryProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onSubmit(name.trim())
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-background via-background to-purple-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8 animate-fade-in-up">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 shadow-lg mb-4 animate-smooth-bounce">
            <User className="w-10 h-10 text-indigo-500" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            Let's get started
          </h2>
          <p className="text-muted-foreground/80 text-lg">
            What should I call you during the interview?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 text-lg bg-secondary/60 border-border/50 placeholder:text-muted-foreground/60 backdrop-blur-sm rounded-xl transition-all duration-300 focus:bg-secondary focus:border-accent/50 focus:shadow-lg focus:shadow-indigo-500/10"
              autoFocus
            />
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 btn-glow shadow-lg transition-all duration-300"
            disabled={!name.trim()}
          >
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <div className="text-center">
          <p className="text-xs text-muted-foreground/60">
            <span className="inline-block animate-pulse">✨</span> Your name will be remembered throughout the interview
          </p>
        </div>
      </div>
    </div>
  )
}
