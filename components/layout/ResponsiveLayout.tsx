"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"

interface ResponsiveLayoutProps {
  children: ReactNode
  className?: string
}

export function ResponsiveLayout({ children, className = "" }: ResponsiveLayoutProps) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-peach/10 via-background to-sage-green/10 relative overflow-hidden ${className}`}>
      {/* Mobile Layout */}
      <div className="block md:hidden">
        {children}
      </div>
      
      {/* Desktop Layout */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-8 space-y-6">
                {/* Logo */}
                <div className="text-center lg:text-left">
                  <h1 className="text-2xl font-bold text-foreground">MindfulAI</h1>
                  <p className="text-muted-foreground">Your wellness companion</p>
                </div>
                
                {/* Navigation */}
                <nav className="space-y-2">
                  {[
                    { name: "Dashboard", href: "/dashboard", active: true },
                    { name: "Mood Journal", href: "/tools?tab=journal" },
                    { name: "Goals", href: "/tools?tab=goals" },
                    { name: "Resources", href: "/tools?tab=resources" },
                    { name: "Chat", href: "/chat" },
                    { name: "Settings", href: "/settings" }
                  ].map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className={`block px-4 py-3 rounded-xl transition-colors ${
                        item.active
                          ? "bg-sage-green text-white"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
              </div>
            </motion.aside>
            
            {/* Main Content */}
            <motion.main
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3"
            >
              <div className="space-y-8">
                {children}
              </div>
            </motion.main>
          </div>
        </div>
      </div>
    </div>
  )
}
