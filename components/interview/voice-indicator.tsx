'use client'

import { cn } from '@/lib/utils'

interface VoiceIndicatorProps {
  isActive: boolean
  type: 'speaking' | 'listening'
}

export function VoiceIndicator({ isActive, type }: VoiceIndicatorProps) {
  if (!isActive) return null

  const isSpeaking = type === 'speaking'

  return (
    <div className={cn(
      'flex items-center gap-2 px-3 py-2 rounded-full border transition-all duration-300 shadow-md',
      isSpeaking 
        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/10 border-green-500/50' 
        : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/10 border-blue-500/50'
    )}>
      <div className="flex items-center gap-1.5">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={cn(
              'w-1.5 rounded-full transition-all',
              isSpeaking ? 'bg-green-500' : 'bg-blue-500',
            )}
            style={{
              height: '12px',
              animation: `pulse 0.8s ease-in-out infinite`,
              animationDelay: `${i * 150}ms`,
            }}
          />
        ))}
      </div>
      <span className={cn(
        'text-xs font-bold whitespace-nowrap',
        isSpeaking 
          ? 'text-green-600 dark:text-green-400' 
          : 'text-blue-600 dark:text-blue-400'
      )}>
        {isSpeaking ? '🎤 Speaking...' : '👂 Listening...'}
      </span>
    </div>
  )
}

export function SpeakingAnimation() {
  return (
    <div className="flex items-center gap-1">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="w-1.5 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-full"
          style={{
            height: '16px',
            animation: `smoothBounce 0.8s ease-in-out infinite`,
            animationDelay: `${i * 100}ms`,
          }}
        />
      ))}
    </div>
  )
}
