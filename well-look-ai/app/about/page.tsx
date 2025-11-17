"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Shield, Target, Heart } from "lucide-react"

export default function About() {
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About WellLook AI</h1>
            <p className="text-lg text-muted-foreground">Empowering self-care through simple, AI-driven insights</p>
          </div>

          {/* Mission Section */}
          <Card className="bg-card border-border p-8 mb-8 animate-fade-in">
            <div className="flex gap-4 items-start mb-6">
              <Target className="text-primary flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
                <p className="text-foreground/90 leading-relaxed mb-4">
                  At WellLook AI, we believe that self-care should be accessible, personalized, and empowering. Our
                  mission is to make quality wellness guidance available to everyone through the power of artificial
                  intelligence.
                </p>
                <p className="text-foreground/90 leading-relaxed">
                  We're committed to helping you discover personalized skincare routines and mental wellness strategies
                  that work for your unique needs, all while respecting your privacy and keeping your data secure.
                </p>
              </div>
            </div>
          </Card>

          {/* Privacy Section */}
          <Card className="bg-card border-border p-8 mb-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <div className="flex gap-4 items-start mb-6">
              <Shield className="text-accent flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-2xl font-bold mb-3">Privacy & Data</h2>
                <p className="text-foreground/90 leading-relaxed mb-4">
                  <strong>We do not store any personal or medical data.</strong> Every recommendation is generated in
                  real-time based on your session inputs, which are not saved to any database.
                </p>
                <p className="text-foreground/90 leading-relaxed">
                  This app provides informational guidance only and is not intended to diagnose, treat, cure, or prevent
                  any disease. Always consult with qualified healthcare professionals for medical advice.
                </p>
              </div>
            </div>
          </Card>

          {/* Values Section */}
          <Card className="bg-card border-border p-8 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="flex gap-4 items-start mb-6">
              <Heart className="text-primary flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-2xl font-bold mb-3">Our Values</h2>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground/90">
                      <strong>Accessibility:</strong> Making wellness guidance available to everyone
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground/90">
                      <strong>Privacy:</strong> Your data remains private and secure
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground/90">
                      <strong>Personalization:</strong> Recommendations tailored to your unique needs
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground/90">
                      <strong>Honesty:</strong> Clear disclaimers and realistic expectations
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Disclaimers */}
          <div className="mt-12 p-6 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-lg">
            <h3 className="font-bold text-yellow-900 dark:text-yellow-300 mb-3">Important Disclaimers</h3>
            <ul className="space-y-2 text-sm text-yellow-900 dark:text-yellow-300/90">
              <li>
                • WellLook AI is not a substitute for professional medical, dermatological, or mental health advice
              </li>
              <li>• Always consult qualified healthcare professionals for persistent health concerns</li>
              <li>• If you are experiencing a mental health crisis, please contact emergency services or call 988</li>
              <li>• Results and recommendations are for informational purposes only</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
