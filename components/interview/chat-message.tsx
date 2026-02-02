'use client'

import { cn } from '@/lib/utils'
import { Bot, User } from 'lucide-react'

interface ChatMessageProps {
  role: 'user' | 'assistant'
  content: string
  isLatest?: boolean
}

export function ChatMessage({ role, content, isLatest }: ChatMessageProps) {
  const isAssistant = role === 'assistant'

  return (
    <div
      className={cn(
        'flex gap-4 p-4 rounded-xl transition-all duration-300',
        isAssistant 
          ? 'bg-gradient-to-r from-secondary/60 to-secondary/40 border border-secondary/50 shadow-md hover:shadow-lg' 
          : 'bg-gradient-to-r from-accent/10 to-transparent border border-accent/20',
        isLatest && 'animate-fade-in-up'
      )}
    >
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-300',
          isAssistant 
            ? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-md' 
            : 'bg-accent/20 text-accent border border-accent/30'
        )}
      >
        {isAssistant ? (
          <Bot className="w-4 h-4" />
        ) : (
          <User className="w-4 h-4" />
        )}
      </div>
      <div className="flex-1 space-y-1 min-w-0">
        <p className={cn(
          'text-xs font-semibold tracking-wider uppercase',
          isAssistant 
            ? 'text-foreground/70' 
            : 'text-accent/70'
        )}>
          {isAssistant ? 'Interviewer' : 'You'}
        </p>
        <div className="text-foreground/90 whitespace-pre-wrap break-words leading-relaxed font-medium">
          {content}
        </div>
      </div>
    </div>
  )
}
