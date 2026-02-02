'use client'

import React from "react"

import { useState, useRef, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ChatMessage } from './chat-message'
import { VoiceIndicator } from './voice-indicator'
import { ProgressIndicator } from './progress-indicator'
import { useVoice } from '@/hooks/use-voice'
import { getQuestionsForRole } from '@/lib/questions'
import type { Role, AnswerRecord } from '@/lib/interview-store'
import { TOTAL_QUESTIONS } from '@/lib/interview-store'
import { Mic, MicOff, Send, Volume2, VolumeX } from 'lucide-react'

interface InterviewChatProps {
  userName: string
  role: Role
  onComplete: (answers: AnswerRecord[]) => void
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function InterviewChat({ userName, role, onComplete }: InterviewChatProps) {
  const [input, setInput] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [hasStarted, setHasStarted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const lastSpokenRef = useRef<string | null>(null)

  // Get predefined questions for this role
  const questions = getQuestionsForRole(role)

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

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Start interview with first question
  useEffect(() => {
    if (!hasStarted && questions.length > 0) {
      setHasStarted(true)
      const introMessage: Message = {
        id: 'intro',
        role: 'assistant',
        content: `Alright ${userName}, let's begin the interview for the ${role} position. I'll ask you ${TOTAL_QUESTIONS} questions. Take your time to answer each one thoroughly.`
      }
      const firstQuestion: Message = {
        id: 'q-0',
        role: 'assistant',
        content: `Question 1 of ${TOTAL_QUESTIONS}: ${questions[0]}`
      }
      setMessages([introMessage, firstQuestion])
    }
  }, [hasStarted, questions, userName, role])

  // Speak new assistant messages
  useEffect(() => {
    if (!voiceEnabled || messages.length === 0) return
    
    const lastMessage = messages[messages.length - 1]
    if (lastMessage.role === 'assistant' && lastSpokenRef.current !== lastMessage.id) {
      lastSpokenRef.current = lastMessage.id
      speak(lastMessage.content)
    }
  }, [messages, voiceEnabled, speak])

  const handleSubmit = useCallback((e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim()) return
    
    stopListening()
    const userAnswer = input.trim()
    
    // Add user message
    const userMessage: Message = {
      id: `user-${currentQuestionIndex}`,
      role: 'user',
      content: userAnswer
    }
    
    // Record the answer
    const answerRecord: AnswerRecord = {
      questionIndex: currentQuestionIndex,
      question: questions[currentQuestionIndex],
      answer: userAnswer
    }
    
    const newAnswers = [...answers, answerRecord]
    setAnswers(newAnswers)
    setMessages(prev => [...prev, userMessage])
    setInput('')
    
    // Check if interview is complete
    if (currentQuestionIndex >= TOTAL_QUESTIONS - 1) {
      // Add completion message
      setTimeout(() => {
        const completeMessage: Message = {
          id: 'complete',
          role: 'assistant',
          content: `Thank you, ${userName}. You've completed all ${TOTAL_QUESTIONS} questions. Click the button below to generate your feedback.`
        }
        setMessages(prev => [...prev, completeMessage])
      }, 500)
    } else {
      // Move to next question
      const nextIndex = currentQuestionIndex + 1
      setCurrentQuestionIndex(nextIndex)
      
      setTimeout(() => {
        const nextQuestion: Message = {
          id: `q-${nextIndex}`,
          role: 'assistant',
          content: `Question ${nextIndex + 1} of ${TOTAL_QUESTIONS}: ${questions[nextIndex]}`
        }
        setMessages(prev => [...prev, nextQuestion])
      }, 800)
    }
  }, [input, currentQuestionIndex, questions, answers, userName, stopListening])

  const handleGenerateFeedback = () => {
    onComplete(answers)
  }

  const toggleVoice = () => {
    if (isSpeaking) {
      stopSpeaking()
    }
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

  const isComplete = answers.length >= TOTAL_QUESTIONS

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-background to-background/50">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-border/50 bg-gradient-to-r from-card/80 to-card/40 backdrop-blur-md p-4 shadow-sm">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-1 animate-fade-in-down">
              <h1 className="text-lg font-bold text-foreground">{role} Interview</h1>
              <p className="text-sm text-muted-foreground/80">Candidate: <span className="font-semibold text-foreground/90">{userName}</span></p>
            </div>
            <div className="flex items-center gap-3">
              <VoiceIndicator isActive={isSpeaking} type="speaking" />
              <VoiceIndicator isActive={isListening} type="listening" />
            </div>
          </div>
          <ProgressIndicator currentQuestion={Math.min(currentQuestionIndex + 1, TOTAL_QUESTIONS)} />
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
      <footer className="flex-shrink-0 border-t border-border/50 bg-gradient-to-r from-card/60 to-card/40 backdrop-blur-md p-4 shadow-lg">
        <div className="max-w-3xl mx-auto">
          {isComplete ? (
            <div className="text-center space-y-4 animate-scale-in">
              <div className="space-y-2">
                <p className="text-foreground/80 font-semibold">Interview completed</p>
                <p className="text-muted-foreground">Ready to see your personalized feedback and detailed analysis?</p>
              </div>
              <Button 
                onClick={handleGenerateFeedback}
                size="lg"
                className="text-lg px-8 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 btn-glow shadow-lg"
              >
                Generate Feedback
              </Button>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="flex gap-3">
                <div className="flex-1 relative">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={isListening ? '🎤 Listening to your response...' : 'Type your answer or use voice...'}
                    className="min-h-[60px] max-h-[200px] resize-none bg-secondary/60 border-border/50 backdrop-blur-sm rounded-xl transition-all duration-300 focus:bg-secondary focus:border-accent/50 focus:shadow-lg"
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
              
              <p className="text-xs text-muted-foreground/70 mt-2 text-center">
                <span className="inline-block mx-1">⌨️ Enter</span> to send • <span className="inline-block mx-1">⇧ Shift+Enter</span> for new line
              </p>
            </>
          )}
        </div>
      </footer>
    </div>
  )
}
