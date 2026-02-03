"use client"

import { Dices, CircleDot, Rocket, Smile, Backpack } from "lucide-react"
import type { ToolType } from "@/app/page"

interface MainMenuProps {
  onSelectTool: (tool: ToolType) => void
}

const tools = [
  {
    id: "blooms" as ToolType,
    title: "Куб Блума",
    icon: Dices,
    color: "bg-blue",
    hoverColor: "hover:bg-blue/90",
    textColor: "text-white",
  },
  {
    id: "traffic" as ToolType,
    title: "Светофор",
    icon: CircleDot,
    color: "bg-yellow",
    hoverColor: "hover:bg-yellow/90",
    textColor: "text-foreground",
  },
  {
    id: "strategy" as ToolType,
    title: "Стратегия 3-2-1",
    icon: Rocket,
    color: "bg-purple",
    hoverColor: "hover:bg-purple/90",
    textColor: "text-white",
  },
  {
    id: "mood" as ToolType,
    title: "Градусник настроения",
    icon: Smile,
    color: "bg-pink",
    hoverColor: "hover:bg-pink/90",
    textColor: "text-white",
  },
  {
    id: "backpack" as ToolType,
    title: "Рюкзак",
    icon: Backpack,
    color: "bg-green",
    hoverColor: "hover:bg-green/90",
    textColor: "text-white",
  },
]

export function MainMenu({ onSelectTool }: MainMenuProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-12">
      <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground text-center text-balance">
        Время подумать!
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 w-full max-w-7xl px-4">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onSelectTool(tool.id)}
            className={`${tool.color} ${tool.hoverColor} ${tool.textColor} rounded-3xl p-8 flex flex-col items-center justify-center gap-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg min-h-[280px] cursor-pointer`}
          >
            <tool.icon className="h-24 w-24 md:h-28 md:w-28" strokeWidth={1.5} />
            <span className="text-2xl md:text-3xl font-bold text-center leading-tight">
              {tool.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
