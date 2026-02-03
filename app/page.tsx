"use client"

import { useState } from "react"
import { Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MainMenu } from "@/components/main-menu"
import { BloomsCube } from "@/components/blooms-cube"
import { TrafficLight } from "@/components/traffic-light"
import { Strategy321 } from "@/components/strategy-321"
import { MoodMeter } from "@/components/mood-meter"
import { Backpack } from "@/components/backpack"

export type ToolType = "menu" | "blooms" | "traffic" | "strategy" | "mood" | "backpack"

export default function ReflectionHub() {
  const [activeView, setActiveView] = useState<ToolType>("menu")

  const renderView = () => {
    switch (activeView) {
      case "blooms":
        return <BloomsCube />
      case "traffic":
        return <TrafficLight />
      case "strategy":
        return <Strategy321 />
      case "mood":
        return <MoodMeter />
      case "backpack":
        return <Backpack />
      default:
        return <MainMenu onSelectTool={setActiveView} />
    }
  }

  return (
    <main className="min-h-screen bg-background p-6 relative">
      {activeView !== "menu" && (
        <Button
          onClick={() => setActiveView("menu")}
          size="lg"
          className="absolute top-6 left-6 z-50 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-16 w-16 shadow-lg"
        >
          <Home className="h-8 w-8" />
          <span className="sr-only">На главную</span>
        </Button>
      )}
      {renderView()}
    </main>
  )
}
