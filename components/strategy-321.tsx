"use client"

const sections = [
  {
    number: 3,
    title: "факта,",
    subtitle: "которые я узнал",
    color: "bg-purple",
    textColor: "text-white",
  },
  {
    number: 2,
    title: "вещи,",
    subtitle: "которые меня удивили",
    color: "bg-blue",
    textColor: "text-white",
  },
  {
    number: 1,
    title: "вопрос,",
    subtitle: "который у меня остался",
    color: "bg-pink",
    textColor: "text-white",
  },
]

export function Strategy321() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-4 py-12">
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-center">
        Стратегия 3-2-1
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {sections.map((section) => (
          <div
            key={section.number}
            className={`${section.color} ${section.textColor} rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center gap-4 shadow-xl min-h-[300px] md:min-h-[400px]`}
          >
            <span className="text-8xl md:text-9xl lg:text-[10rem] font-bold leading-none">
              {section.number}
            </span>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold">
                {section.title}
              </p>
              <p className="text-xl md:text-2xl opacity-90">
                {section.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-2xl md:text-3xl text-muted-foreground text-center max-w-2xl mt-4">
        Подумай и поделись своими мыслями!
      </p>
    </div>
  )
}
