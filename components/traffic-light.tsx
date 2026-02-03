"use client"

import { useState } from "react"

type LightColor = "red" | "yellow" | "green" | null

const lights = [
  {
    id: "red" as const,
    label: "СТОП",
    description: "Я не понимаю",
    color: "bg-red",
    activeColor: "bg-red",
    dimColor: "bg-red/30",
  },
  {
    id: "yellow" as const,
    label: "ПОДОЖДИ",
    description: "У меня есть вопросы",
    color: "bg-yellow",
    activeColor: "bg-yellow",
    dimColor: "bg-yellow/30",
  },
  {
    id: "green" as const,
    label: "ВПЕРЁД",
    description: "Я всё понял!",
    color: "bg-green",
    activeColor: "bg-green",
    dimColor: "bg-green/30",
  },
]

export function TrafficLight() {
  const [selectedLight, setSelectedLight] = useState<LightColor>(null)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-4">
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-center">
        Светофор
      </h2>
      
      <div className="bg-foreground/90 rounded-[3rem] p-6 md:p-8 flex flex-col gap-6 md:gap-8 shadow-2xl">
        {lights.map((light) => {
          const isSelected = selectedLight === light.id
          const isDimmed = selectedLight !== null && !isSelected
          
          return (
            <button
              key={light.id}
              onClick={() => setSelectedLight(light.id)}
              className={`
                w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full 
                transition-all duration-500 cursor-pointer
                ${isDimmed ? light.dimColor : light.activeColor}
                ${isSelected ? "ring-8 ring-white shadow-[0_0_60px_20px] scale-110" : "hover:scale-105"}
              `}
              style={{
                boxShadow: isSelected 
                  ? `0 0 60px 20px ${light.id === "red" ? "rgba(239,68,68,0.6)" : light.id === "yellow" ? "rgba(234,179,8,0.6)" : "rgba(34,197,94,0.6)"}`
                  : undefined
              }}
              aria-label={`${light.label} - ${light.description}`}
            />
          )
        })}
      </div>

      {/* Labels */}
      <div className="flex flex-col gap-6 mt-4">
        {lights.map((light) => {
          const isSelected = selectedLight === light.id
          
          return (
            <div 
              key={light.id}
              className={`text-center transition-all duration-300 ${isSelected ? "scale-110" : "opacity-70"}`}
            >
              <p className={`text-3xl md:text-4xl font-bold ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
                {light.label}
              </p>
              <p className={`text-xl md:text-2xl ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
                {light.description}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
