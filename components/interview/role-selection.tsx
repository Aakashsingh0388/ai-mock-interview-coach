'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ROLES, type Role } from '@/lib/interview-store'
import { ArrowRight, Briefcase } from 'lucide-react'

interface RoleSelectionProps {
  userName: string
  onSelect: (role: Role) => void
}

export function RoleSelection({ userName, onSelect }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)

  const handleContinue = () => {
    if (selectedRole) {
      onSelect(selectedRole)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-background via-background to-pink-500/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8 animate-fade-in-up">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 border border-orange-500/30 shadow-lg mb-4 animate-smooth-bounce" style={{ animationDelay: '0.5s' }}>
            <Briefcase className="w-10 h-10 text-orange-500" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            Great, {userName}!
          </h2>
          <p className="text-muted-foreground/80 text-lg">
            Which role are you interviewing for?
          </p>
        </div>

        <div className="space-y-4">
          <Select onValueChange={(value) => setSelectedRole(value as Role)}>
            <SelectTrigger className="h-12 text-base bg-secondary/60 border-border/50 backdrop-blur-sm rounded-xl transition-all duration-300 focus:bg-secondary focus:border-accent/50 focus:shadow-lg focus:shadow-orange-500/10">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent className="bg-card/95 border-border/50 backdrop-blur-sm">
              {ROLES.map((role) => (
                <SelectItem 
                  key={role} 
                  value={role}
                  className="text-base cursor-pointer transition-colors duration-200 hover:bg-secondary/50"
                >
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button 
            onClick={handleContinue}
            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 btn-glow shadow-lg transition-all duration-300"
            disabled={!selectedRole}
          >
            Start Interview
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="text-center p-4 rounded-xl bg-secondary/30 border border-border/50">
          <p className="text-sm text-muted-foreground/80">
            The interview will consist of <span className="font-semibold text-foreground">15 questions</span> covering technical concepts, scenarios, and decision-making.
          </p>
        </div>
      </div>
    </div>
  )
}
