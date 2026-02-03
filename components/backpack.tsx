"use client"

import { useState } from "react"
import { Backpack as BackpackIcon, Pencil, Lightbulb, BookOpen, Star, Heart, Users, MessageCircle, Brain, Sparkles, Check } from "lucide-react"

const categories = [
  {
    id: "knowledge",
    icon: BookOpen,
    title: "Новые знания",
    color: "bg-blue",
    description: "Что нового я узнал сегодня?",
    examples: ["Новые факты", "Интересная информация", "Правила и законы", "Исторические события"]
  },
  {
    id: "skills",
    icon: Star,
    title: "Навыки",
    color: "bg-yellow",
    description: "Чему я научился делать?",
    examples: ["Считать быстрее", "Писать аккуратнее", "Рисовать", "Решать задачи"]
  },
  {
    id: "ideas",
    icon: Lightbulb,
    title: "Идеи",
    color: "bg-purple",
    description: "Какие мысли у меня появились?",
    examples: ["Хочу узнать больше о...", "Можно попробовать...", "Интересно, а что если..."]
  },
  {
    id: "emotions",
    icon: Heart,
    title: "Эмоции",
    color: "bg-pink",
    description: "Что я почувствовал на уроке?",
    examples: ["Радость открытия", "Гордость за себя", "Удивление", "Интерес"]
  },
  {
    id: "teamwork",
    icon: Users,
    title: "Работа в команде",
    color: "bg-green",
    description: "Как я работал с другими?",
    examples: ["Помогал друзьям", "Слушал других", "Делился идеями", "Работал вместе"]
  },
]

export function Backpack() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [packedItems, setPackedItems] = useState<string[]>([])

  const handleSelectExample = (example: string) => {
    if (packedItems.includes(example)) {
      setPackedItems(packedItems.filter(item => item !== example))
    } else {
      setPackedItems([...packedItems, example])
    }
  }

  const selectedCategoryData = categories.find(c => c.id === selectedCategory)

  return (
    <div className="flex flex-col items-center min-h-screen gap-6 px-4 py-8">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center text-balance">
        Рюкзак знаний
      </h2>
      
      {/* Instructions */}
      <div className="bg-card rounded-3xl p-6 md:p-8 shadow-xl max-w-4xl w-full">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-green rounded-2xl flex items-center justify-center shrink-0">
            <BackpackIcon className="h-8 w-8 md:h-10 md:w-10 text-white" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-card-foreground mb-2">
              Как это работает?
            </h3>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Представь, что твой рюкзак — это место, куда ты складываешь все полезное с урока. 
              Выбери категорию и отметь, что ты сегодня забираешь с собой!
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl">
        {/* Categories */}
        <div className="flex-1">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-center lg:text-left">
            Выбери категорию:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`${category.color} p-4 md:p-6 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  selectedCategory === category.id ? "ring-4 ring-foreground/30 scale-105" : ""
                }`}
              >
                <div className="flex flex-col items-center gap-2 text-white">
                  <category.icon className="h-10 w-10 md:h-12 md:w-12" strokeWidth={2} />
                  <span className="text-lg md:text-xl font-bold text-center">{category.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected category details */}
        <div className="flex-1">
          {selectedCategoryData ? (
            <div className="bg-card rounded-3xl p-6 md:p-8 shadow-xl h-full">
              <div className={`${selectedCategoryData.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                <selectedCategoryData.icon className="h-10 w-10 text-white" strokeWidth={2} />
              </div>
              <h4 className="text-2xl md:text-3xl font-bold text-card-foreground text-center mb-2">
                {selectedCategoryData.title}
              </h4>
              <p className="text-lg md:text-xl text-muted-foreground text-center mb-6">
                {selectedCategoryData.description}
              </p>
              
              <p className="text-lg font-semibold text-card-foreground mb-3">
                Нажми, чтобы положить в рюкзак:
              </p>
              <div className="flex flex-wrap gap-3">
                {selectedCategoryData.examples.map((example) => {
                  const isPacked = packedItems.includes(example)
                  return (
                    <button
                      key={example}
                      onClick={() => handleSelectExample(example)}
                      className={`px-5 py-3 rounded-full text-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                        isPacked 
                          ? `${selectedCategoryData.color} text-white shadow-lg scale-105` 
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {isPacked && <Check className="h-5 w-5" />}
                      {example}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="bg-muted/50 rounded-3xl p-8 h-full flex flex-col items-center justify-center min-h-[300px]">
              <Brain className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <p className="text-xl md:text-2xl text-muted-foreground text-center">
                Выбери категорию слева, чтобы увидеть примеры
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Packed items summary */}
      {packedItems.length > 0 && (
        <div className="bg-green/10 border-2 border-green/30 rounded-3xl p-6 md:p-8 w-full max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-green" />
            <h4 className="text-2xl md:text-3xl font-bold text-foreground">
              Мой рюкзак сегодня ({packedItems.length}):
            </h4>
          </div>
          <div className="flex flex-wrap gap-3">
            {packedItems.map((item) => (
              <span
                key={item}
                className="bg-green text-white px-5 py-3 rounded-full text-lg font-medium shadow-md flex items-center gap-2"
              >
                <Check className="h-5 w-5" />
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Final reflection */}
      <div className="bg-card rounded-3xl p-6 md:p-8 shadow-xl max-w-3xl w-full">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <MessageCircle className="h-8 w-8 text-primary" />
          <h4 className="text-2xl md:text-3xl font-bold text-card-foreground">
            Подумай и ответь:
          </h4>
        </div>
        <div className="space-y-4">
          <p className="text-xl md:text-2xl text-card-foreground text-center leading-relaxed">
            Что из этого тебе пригодится завтра или в будущем?
          </p>
          <p className="text-xl md:text-2xl text-card-foreground text-center leading-relaxed">
            Чем из рюкзака ты можешь поделиться с друзьями или семьёй?
          </p>
        </div>
      </div>
    </div>
  )
}
