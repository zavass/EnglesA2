import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function WelcomePage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-6 modern-hero p-12 rounded-2xl">
          <h1 className="text-5xl bold-heading text-gradient floating-element">
            Topics for the second partial of the English course
          </h1>
          <p className="text-xl sophisticated-text max-w-2xl mx-auto text-foreground/80">
            In this unit, we'll review topics such as For and Since, the present perfect, and the simple future. We've
            covered these topics throughout the unit.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="elegant-card p-6 rounded-2xl element-3d">
              <img
                src="/english-learning-hero.jpg"
                alt="English learning with books, grammar symbols, and educational elements"
                className="w-full max-w-md mx-auto rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="elegant-card element-3d hover:shadow-2xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <span className="sophisticated-text">Present Perfect Tense</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground sophisticated-text">
                Learn how to use "have/has + past participle" to express actions that started in the past and continue
                to the present, or completed actions with present relevance.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-primary">You'll master:</h4>
                <ul className="text-sm text-muted-foreground space-y-2 sophisticated-text">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Formation and structure</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>When to use Present Perfect</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Positive, negative & question forms</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Interactive quiz challenges</span>
                  </li>
                </ul>
              </div>
              <Link href="/present-perfect">
                <Button className="w-full h-12 text-base font-medium">Start Learning</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="elegant-card element-3d hover:shadow-2xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-lg">🔮</span>
                </div>
                <span className="sophisticated-text">Simple Future Tense</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground sophisticated-text">
                Master the different ways to express future actions in English, including "will", "going to", and
                present continuous for future plans.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-accent">You'll master:</h4>
                <ul className="text-sm text-muted-foreground space-y-2 sophisticated-text">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span>Will vs Going to</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span>Future predictions & promises</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span>Planned future actions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span>Interactive quiz challenges</span>
                  </li>
                </ul>
              </div>
              <Link href="/simple-future">
                <Button className="w-full h-12 text-base font-medium">Start Learning</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="elegant-card element-3d hover:shadow-2xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-3 text-xl">
              <div className="w-10 h-10 rounded-full bg-chart-3/10 flex items-center justify-center">
                <span className="text-lg">⏰</span>
              </div>
              <span className="sophisticated-text">For & Since</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground sophisticated-text">
              Understand the crucial difference between "for" and "since" when expressing duration and starting points
              in time.
            </p>
            <div className="space-y-3">
              <h4 className="font-semibold text-sm" style={{ color: "oklch(0.55 0.1 200)" }}>
                You'll master:
              </h4>
              <ul className="text-sm text-muted-foreground space-y-2 sophisticated-text">
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "oklch(0.55 0.1 200)" }}></div>
                  <span>Duration vs Starting Point</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "oklch(0.55 0.1 200)" }}></div>
                  <span>Time expressions with For & Since</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "oklch(0.55 0.1 200)" }}></div>
                  <span>Common mistakes to avoid</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "oklch(0.55 0.1 200)" }}></div>
                  <span>Interactive quiz challenges</span>
                </li>
              </ul>
            </div>
            <Link href="/for-and-since">
              <Button className="w-full h-12 text-base font-medium">Start Learning</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="glass-effect border-2">
          <CardContent className="p-8">
            <div className="text-center space-y-8">
              <h3 className="text-3xl bold-heading text-gradient">How This Platform Works</h3>
              <div className="grid md:grid-cols-4 gap-8 mt-8">
                <div className="space-y-4 floating-element">
                  <div className="w-16 h-16 elegant-card rounded-2xl flex items-center justify-center mx-auto element-3d">
                    <span className="text-2xl">📚</span>
                  </div>
                  <h4 className="font-semibold text-lg sophisticated-text">Learn Concepts</h4>
                  <p className="text-sm text-muted-foreground sophisticated-text">
                    Understand the theory and rules behind each grammar topic with clear explanations
                  </p>
                </div>
                <div className="space-y-4 floating-element" style={{ animationDelay: "1s" }}>
                  <div className="w-16 h-16 elegant-card rounded-2xl flex items-center justify-center mx-auto element-3d">
                    <span className="text-2xl">💡</span>
                  </div>
                  <h4 className="font-semibold text-lg sophisticated-text">See Examples</h4>
                  <p className="text-sm text-muted-foreground sophisticated-text">
                    Practice with clear positive, negative, and question examples with visual aids
                  </p>
                </div>
                <div className="space-y-4 floating-element" style={{ animationDelay: "2s" }}>
                  <div className="w-16 h-16 elegant-card rounded-2xl flex items-center justify-center mx-auto element-3d">
                    <span className="text-2xl">🎥</span>
                  </div>
                  <h4 className="font-semibold text-lg sophisticated-text">Watch Videos</h4>
                  <p className="text-sm text-muted-foreground sophisticated-text">
                    Reinforce learning with explanatory video content and visual demonstrations
                  </p>
                </div>
                <div className="space-y-4 floating-element" style={{ animationDelay: "3s" }}>
                  <div className="w-16 h-16 elegant-card rounded-2xl flex items-center justify-center mx-auto element-3d">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h4 className="font-semibold text-lg sophisticated-text">Take Quizzes</h4>
                  <p className="text-sm text-muted-foreground sophisticated-text">
                    Test your knowledge with interactive quizzes and get instant feedback
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
