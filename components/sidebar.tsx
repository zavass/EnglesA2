"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"

const menuItems = [
  {
    href: "/",
    label: "Home",
    icon: "○",
    description: "Welcome & Overview",
  },
  {
    href: "/present-perfect",
    label: "Present Perfect",
    icon: "○",
    description: "Have/Has + Past Participle",
  },
  {
    href: "/for-and-since",
    label: "For & Since",
    icon: "○",
    description: "Duration vs Starting Point",
  },
  {
    href: "/simple-future",
    label: "Simple Future",
    icon: "○",
    description: "Will + Base Verb",
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <aside className="w-80 glass-effect border-r border-sidebar-border p-8">
      <div className="space-y-8">
        <div className="text-left space-y-2">
          <h1 className="text-3xl bold-heading text-gradient">English Grammar</h1>
          <p className="text-sm text-muted-foreground sophisticated-text">Master the fundamentals with style</p>
          <div className="section-divider mt-4"></div>
        </div>

        <div className="elegant-card p-4 space-y-2">
          <div className="text-center">
            <div className="datetime-display text-lg font-bold">{formatTime(currentTime)}</div>
            <div className="text-xs text-muted-foreground sophisticated-text mt-1">{formatDate(currentTime)}</div>
          </div>
        </div>

        <nav className="space-y-3">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Card
                  className={`p-6 transition-all duration-300 cursor-pointer border-0 element-3d ${
                    isActive
                      ? "elegant-card shadow-lg transform scale-[1.02] strong-border"
                      : "hover:shadow-md bg-transparent hover:bg-card/50"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                        isActive ? "vibrant-accent" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-medium text-base sophisticated-text ${
                          isActive ? "text-primary font-bold" : "text-foreground"
                        }`}
                      >
                        {item.label}
                      </h3>
                      <p
                        className={`text-sm mt-1 sophisticated-text ${
                          isActive ? "text-primary/70" : "text-muted-foreground"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </nav>

        <div className="mt-12 elegant-card p-6 floating-element">
          <h4 className="font-semibold text-base mb-4 text-gradient">Learning Tips</h4>
          <ul className="text-sm text-muted-foreground space-y-3 sophisticated-text">
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span>Practice with real examples</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              <span>Watch explanatory videos</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-3"></div>
              <span>Take interactive quizzes</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-4"></div>
              <span>Focus on structure patterns</span>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  )
}
