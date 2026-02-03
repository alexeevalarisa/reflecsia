"use client"

import { useState } from "react"
import { Dices } from "lucide-react"
import { Button } from "@/components/ui/button"

const prompts = [
  { text: "НАЗОВИ", description: "Что это? Кто это?" },
  { text: "ПОЧЕМУ", description: "По какой причине?" },
  { text: "ОБЪЯСНИ", description: "Расскажи своими словами" },
  { text: "ПРЕДЛОЖИ", description: "Что можно изменить?" },
  { text: "ПРИДУМАЙ", description: "Создай что-то новое" },
  { text: "ПОДЕЛИСЬ", description: "Расскажи другим" },
]

export function BloomsCube() {
  const [currentPrompt, setCurrentPrompt] = useState<typeof prompts[0] | null>(null)
  const [isRolling, setIsRolling] = useState(false)

  const rollCube = () => {
    setIsRolling(true)
    
    let rollCount = 0
    const rollInterval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * prompts.length)
      setCurrentPrompt(prompts[randomIndex])
      rollCount++
      
      if (rollCount >= 15) {
        clearInterval(rollInterval)
        setIsRolling(false)
        const finalIndex = Math.floor(Math.random() * prompts.length)
        setCurrentPrompt(prompts[finalIndex])
      }
    }, 100)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-12 px-4">
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-center">
        Куб Блума
      </h2>
      
      {/* 3D Cube representation */}
      <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80">
        <div 
          className={`w-full h-full bg-blue rounded-3xl shadow-2xl flex items-center justify-center transform transition-transform duration-300 ${isRolling ? "animate-bounce" : ""}`}
          style={{
            transform: isRolling ? "rotateX(20deg) rotateY(20deg)" : "rotateX(10deg) rotateY(-10deg)",
          }}
        >
          <Dices className="h-24 w-24 md:h-32 md:w-32 lg:h-40 lg:w-40 text-white" strokeWidth={1.5} />
        </div>
        {/* Shadow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-foreground/10 rounded-full blur-xl" />
      </div>

      {/* Result display */}
      {currentPrompt && (
        <div className="text-center space-y-4 animate-in fade-in zoom-in duration-500">
          <p className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary">
            {currentPrompt.text}
          </p>
          <p className="text-2xl md:text-3xl text-muted-foreground">
            {currentPrompt.description}
          </p>
        </div>
      )}

      {!currentPrompt && (
        <div className="h-32 flex items-center justify-center">
          <p className="text-2xl md:text-3xl text-muted-foreground text-center">
            Нажми кнопку, чтобы бросить куб!
          </p>
        </div>
      )}

      <Button
        onClick={rollCube}
        disabled={isRolling}
        size="lg"
        className="bg-blue hover:bg-blue/90 text-white text-2xl md:text-3xl px-12 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 h-auto"
      >
        {isRolling ? "Бросаем..." : "БРОСИТЬ КУБ"}
      </Button>
    </div>
  )
}
