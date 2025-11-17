"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AlertCircle, Zap, Loader } from "lucide-react"

const fitnessLevels = ["Beginner", "Intermediate", "Advanced"]
const goals = ["Weight Loss", "Muscle Gain", "Endurance", "Flexibility", "General Health"]
const activityTypes = ["Cardio", "Strength", "HIIT", "Yoga", "Sports"]

export default function FitnessCoach() {
  const [level, setLevel] = useState("")
  const [goal, setGoal] = useState("")
  const [activity, setActivity] = useState("")
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  // AI-powered fitness recommendation generation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!level || !goal || !activity) return

    setLoading(true)
    try {
      const response = await fetch("/api/fitness-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fitnessLevel: level,
          goal,
          activityType: activity,
        }),
      })
      const data = await response.json()
      setRecommendation(data.recommendation)
      setSubmitted(true)
    } catch (error) {
      console.error("Error fetching recommendation:", error)
      alert("Failed to generate recommendation. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Fitness Coach</h1>
            <p className="text-lg text-muted-foreground">
              Get personalized workout plans from a certified fitness coach powered by AI, with natural and
              product-based recommendations.
            </p>
          </div>

          {/* Form Card */}
          <Card className="bg-card border-border p-8 mb-8 animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Fitness Level */}
              <div>
                <label className="block text-sm font-semibold mb-3">Fitness Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {fitnessLevels.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLevel(l)}
                      className={`p-3 rounded-lg font-medium transition-all ${
                        level === l
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fitness Goal */}
              <div>
                <label className="block text-sm font-semibold mb-3">Primary Goal</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {goals.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGoal(g)}
                      className={`p-2 rounded-lg font-medium text-sm transition-all ${
                        goal === g
                          ? "bg-accent text-accent-foreground shadow-lg"
                          : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Activity Type */}
              <div>
                <label className="block text-sm font-semibold mb-3">Preferred Activity</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {activityTypes.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setActivity(a)}
                      className={`p-3 rounded-lg font-medium transition-all ${
                        activity === a
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
                disabled={!level || !goal || !activity || loading}
              >
                {loading ? (
                  <>
                    <Loader size={20} className="mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap size={20} className="mr-2" />
                    Get My Fitness Plan
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Recommendation Result */}
          {submitted && recommendation && (
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/30 p-8 animate-slide-up">
              <div className="flex gap-4">
                <Zap className="text-primary flex-shrink-0 mt-1" size={24} />
                <div className="w-full">
                  <h2 className="text-2xl font-bold mb-4">Your AI-Generated Fitness Plan</h2>
                  <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
                    <div className="text-foreground/90 whitespace-pre-wrap leading-relaxed">{recommendation}</div>
                  </div>

                  {/* Disclaimer */}
                  <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-lg p-4 flex gap-3 mb-6">
                    <AlertCircle className="text-yellow-700 dark:text-yellow-500 flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-sm text-yellow-900 dark:text-yellow-300">
                      This plan is AI-generated based on fitness coaching best practices. Consult a certified personal
                      trainer or physician before starting any new fitness program.
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      setLevel("")
                      setGoal("")
                      setActivity("")
                      setSubmitted(false)
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Get Another Fitness Plan
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Ad Placeholder */}
          {!submitted && (
            <div className="bg-muted rounded-xl h-32 flex items-center justify-center border-2 border-dashed border-border mt-12">
              <p className="text-muted-foreground font-semibold">Ad placeholder</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
