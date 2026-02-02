'use client'

import React from "react"

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ChatMessage } from './chat-message'
import { VoiceIndicator } from './voice-indicator'
import { useVoice } from '@/hooks/use-voice'
import { Mic, MicOff, Send, Volume2, VolumeX } from 'lucide-react'

interface GreetingChatProps {
  userName: string
  onComplete: () => void
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function GreetingChat({ userName, onComplete }: GreetingChatProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [turn, setTurn] = useState(0)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [hasStarted, setHasStarted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const lastSpokenRef = useRef<string | null>(null)

  const { 
    isListening, 
    isSpeaking, 
    transcript, 
    startListening, 
    stopListening, 
    speak, 
    stopSpeaking,
    isSupported 
  } = useVoice({
    onResult: (text) => {
      setInput(text)
    },
  })

  // Start with greeting
  useEffect(() => {
    if (!hasStarted) {
      setHasStarted(true)
      const greeting: Message = {
        id: 'greeting',
        role: 'assistant',
        content: `Hi ${userName}, how are you today?`
      }
      setMessages([greeting])
    }
  }, [hasStarted, userName])

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Speak assistant messages
  useEffect(() => {
    if (!voiceEnabled || messages.length === 0) return
    
    const lastMessage = messages[messages.length - 1]
    if (lastMessage.role === 'assistant' && lastSpokenRef.current !== lastMessage.id) {
      lastSpokenRef.current = lastMessage.id
      speak(lastMessage.content)
    }
  }, [messages, voiceEnabled, speak])

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim()) return
    
    stopListening()
    const userMessage: Message = {
      id: `user-${turn}`,
      role: 'user',
      content: input.trim()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setTurn(prev => prev + 1)
    
    // Fixed response after first user reply
    setTimeout(() => {
      const response: Message = {
        id: `response-${turn}`,
        role: 'assistant',
        content: "That's good to hear. Let's proceed to select your interview role."
      }
      setMessages(prev => [...prev, response])
      
      // Auto-proceed after showing the response
      setTimeout(() => {
        onComplete()
      }, 2000)
    }, 800)
  }

  const toggleVoice = () => {
    if (isSpeaking) stopSpeaking()
    setVoiceEnabled(!voiceEnabled)
  }

  const toggleListening = () => {
    if (isListening) {
      stopListening()
      if (transcript.trim()) {
        setTimeout(() => handleSubmit(), 100)
      }
    } else {
      startListening()
    }
  }

  const showInput = turn === 0

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-background/50">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-border/50 bg-gradient-to-r from-card/80 to-card/40 backdrop-blur-md p-4 shadow-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between animate-fade-in-down">
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-foreground">Welcome, {userName}!</h1>
            <p className="text-sm text-muted-foreground/80">Let's start with a quick introduction</p>
          </div>
          <div className="flex items-center gap-3">
            <VoiceIndicator isActive={isSpeaking} type="speaking" />
            <VoiceIndicator isActive={isListening} type="listening" />
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-transparent via-indigo-500/5 to-transparent">
        <div className="max-w-3xl mx-auto p-4 space-y-4">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              isLatest={message.id === messages[messages.length - 1]?.id}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      {showInput && (
        <footer className="flex-shrink-0 border-t border-border/50 bg-gradient-to-r from-card/60 to-card/40 backdrop-blur-md p-4 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <div className="flex-1">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? '🎤 Listening to you...' : 'How are you feeling today?'}
                  className="min-h-[60px] max-h-[120px] resize-none bg-secondary/60 border-border/50 backdrop-blur-sm rounded-xl transition-all duration-300 focus:bg-secondary focus:border-accent/50 focus:shadow-lg"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSubmit()
                    }
                  }}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={toggleVoice}
                  className={`h-10 w-10 rounded-xl transition-all duration-300 ${voiceEnabled ? 'bg-green-500/20 border-green-500/50 text-green-600 hover:bg-green-500/30' : 'bg-muted/50'}`}
                  title={voiceEnabled ? 'Disable voice' : 'Enable voice'}
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </Button>
                
                {isSupported && (
                  <Button
                    type="button"
                    variant={isListening ? 'destructive' : 'outline'}
                    size="icon"
                    onClick={toggleListening}
                    className={`h-10 w-10 rounded-xl transition-all duration-300 ${isListening ? 'bg-red-500/20 border-red-500/50 text-red-600 animate-pulse' : 'bg-muted/50 hover:bg-blue-500/20'}`}
                    title={isListening ? 'Stop listening' : 'Start voice input'}
                  >
                    {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                )}
                
                <Button
                  type="submit"
                  size="icon"
                  className="h-10 w-10 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 btn-glow transition-all duration-300"
                  disabled={!input.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </footer>
      )}
    </div>
  )
}
