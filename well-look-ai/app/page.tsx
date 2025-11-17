"use client"

import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Sparkles, Heart, Brain } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center animate-slide-up">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full">
              <p className="text-sm font-semibold text-primary flex items-center gap-2">
                <Sparkles size={16} />
                AI-Powered Wellness
              </p>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance leading-tight">
              Your Personal AI for Skin, Mind & Confidence
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
              Get personalized skincare routines and mental wellness tips powered by artificial intelligence. Simple,
              supportive, and made for you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/skincare">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  <Heart size={20} className="mr-2" />
                  Analyze Skincare
                </Button>
              </Link>
              <Link href="/mental-health">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <Brain size={20} className="mr-2" />
                  Check Mood
                </Button>
              </Link>
              <Link href="/fitness">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <span className="mr-2">💪</span>
                  Get Fit Plan
                </Button>
              </Link>
            </div>

            {/* Hero Image Placeholder */}
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl h-96 flex items-center justify-center border border-primary/30">
              <div className="text-center">
                <Sparkles size={64} className="mx-auto text-primary/40 mb-4" />
                <p className="text-muted-foreground">Wellness journey awaits</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why WellLook AI?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="text-primary" size={32} />,
                title: "AI Skincare Analysis",
                description: "Get personalized skincare routines based on your skin type and concerns.",
              },
              {
                icon: <Brain className="text-accent" size={32} />,
                title: "Mental Wellness Support",
                description: "Receive supportive suggestions tailored to your current mood and needs.",
              },
              {
                icon: <Sparkles className="text-primary" size={32} />,
                title: "Privacy First",
                description: "We don't store your personal data. Your wellness journey is private.",
              },
              {
                icon: <span className="text-2xl">💪</span>,
                title: "AI Fitness Coach",
                description: "Get personalized workout plans and fitness recommendations tailored to your goals.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-card rounded-xl p-6 border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ad Placeholder */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-muted rounded-xl h-32 flex items-center justify-center border-2 border-dashed border-border">
            <p className="text-muted-foreground font-semibold">Ad placeholder (Google AdSense)</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
