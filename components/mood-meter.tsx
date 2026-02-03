"use client"

import { useState } from "react"

const moods = [
  { id: 1, emoji: "😢", label: "Грустно", color: "bg-red/20" },
  { id: 2, emoji: "😕", label: "Запутался", color: "bg-yellow/20" },
  { id: 3, emoji: "😐", label: "Нормально", color: "bg-muted" },
  { id: 4, emoji: "😊", label: "Хорошо", color: "bg-green/20" },
  { id: 5, emoji: "🤩", label: "Отлично!", color: "bg-pink/20" },
]

export function MoodMeter() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-12 px-4">
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-center">
        Как ты себя чувствуешь?
      </h2>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
        {moods.map((mood) => {
          const isSelected = selectedMood === mood.id
          
          return (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`
                flex flex-col items-center gap-4 p-6 md:p-8 rounded-3xl
                transition-all duration-500 cursor-pointer
                ${mood.color}
                ${isSelected 
                  ? "scale-125 shadow-2xl ring-4 ring-primary" 
                  : "hover:scale-110 hover:shadow-xl"
                }
              `}
              aria-label={mood.label}
            >
              <span 
                className={`
                  text-6xl md:text-7xl lg:text-8xl
                  transition-transform duration-500
                  ${isSelected ? "animate-bounce" : ""}
                `}
              >
                {mood.emoji}
              </span>
              <span className={`
                text-xl md:text-2xl font-bold text-foreground
                transition-opacity duration-300
                ${isSelected ? "opacity-100" : "opacity-70"}
              `}>
                {mood.label}
              </span>
            </button>
          )
        })}
      </div>

      {selectedMood && (
        <div className="text-center animate-in fade-in zoom-in duration-500">
          <p className="text-3xl md:text-4xl text-foreground">
            Ты выбрал: <span className="font-bold">{moods.find(m => m.id === selectedMood)?.label}</span>
          </p>
          <p className="text-xl md:text-2xl text-muted-foreground mt-2">
            Спасибо, что поделился!
          </p>
        </div>
      )}

      {!selectedMood && (
        <p className="text-2xl md:text-3xl text-muted-foreground text-center">
          Выбери смайлик, который показывает твоё настроение
        </p>
      )}
    </div>
  )
}
