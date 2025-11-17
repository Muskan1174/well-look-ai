"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Brain, AlertCircle, Loader } from "lucide-react"

const moodOptions = ["Good", "Okay", "Down", "Anxious", "Stressed"]

export default function MentalHealth() {
  const [mood, setMood] = useState("")
  const [sleep, setSleep] = useState("")
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!mood || !sleep) return

    setLoading(true)
    try {
      const response = await fetch("/api/mental-health-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood,
          sleepHours: Number.parseFloat(sleep),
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Mood Companion</h1>
            <p className="text-lg text-muted-foreground">
              Get supportive, non-clinical wellness suggestions powered by AI based on your mood.
            </p>
          </div>

          {/* Form Card */}
          <Card className="bg-card border-border p-8 mb-8 animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Mood Selection */}
              <div>
                <label className="block text-sm font-semibold mb-3">How are you feeling?</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {moodOptions.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`p-3 rounded-lg font-medium transition-all ${
                        mood === m
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sleep Input */}
              <div>
                <label htmlFor="sleep" className="block text-sm font-semibold mb-3">
                  Hours of sleep last night
                </label>
                <input
                  id="sleep"
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  value={sleep}
                  onChange={(e) => setSleep(e.target.value)}
                  placeholder="Enter hours (e.g., 7.5)"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
                disabled={!mood || !sleep || loading}
              >
                {loading ? (
                  <>
                    <Loader size={20} className="mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain size={20} className="mr-2" />
                    Get Supportive Tips
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Recommendation Result */}
          {submitted && recommendation && (
            <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-accent/30 p-8 animate-slide-up">
              <div className="flex gap-4">
                <Brain className="text-accent flex-shrink-0 mt-1" size={24} />
                <div className="w-full">
                  <h2 className="text-2xl font-bold mb-6">AI-Generated Wellness Guidance</h2>
                  <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
                    <div className="text-foreground/90 whitespace-pre-wrap leading-relaxed">{recommendation}</div>
                  </div>

                  {/* Crisis Disclaimer */}
                  <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg p-4 flex gap-3 mb-6">
                    <AlertCircle className="text-red-700 dark:text-red-500 flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-sm text-red-900 dark:text-red-300">
                      <strong>Important:</strong> This is not a substitute for therapy or professional mental health
                      support. If you are in crisis, please contact emergency services or call 988 (Suicide & Crisis
                      Lifeline).
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      setMood("")
                      setSleep("")
                      setSubmitted(false)
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Check In Again
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
