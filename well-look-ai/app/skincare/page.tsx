"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Heart, AlertCircle, Camera, Upload, Loader } from "lucide-react"

const skinTypeOptions = ["Normal", "Dry", "Oily", "Combination", "Sensitive"]
const concernOptions = ["Acne", "Aging", "Pigmentation", "Redness", "None"]

// Product database for AI recommendations
const productDatabase: Record<string, Record<string, string[]>> = {
  "Normal-Acne": [
    "Salicylic Acid Cleanser (2%) - Removes excess oil and dead skin",
    "Niacinamide Serum - Minimizes pores and reduces breakouts",
    "Lightweight Moisturizer SPF 30 - Hydrates without clogging",
    "Spot Treatment with Benzoyl Peroxide - Targets active acne",
  ],
  "Normal-Aging": [
    "Retinol Night Serum (0.3%) - Boosts collagen production",
    "Vitamin C Morning Serum - Brightens and protects",
    "Hyaluronic Acid Moisturizer - Deep hydration",
    "Broad-spectrum SPF 50 - Essential for sun protection",
  ],
  "Dry-None": [
    "Creamy Cleanser with Ceramides - Gentle and hydrating",
    "Hyaluronic Acid + Glycerin Serum - Intense hydration",
    "Rich Moisturizer with Squalane - Nourishing formula",
    "Weekly Hydrating Mask - Extra moisture boost",
  ],
  "Oily-Acne": [
    "Oil-Control Gel Cleanser - Removes excess sebum",
    "Salicylic Acid Toner - Prevents breakouts",
    "Lightweight Gel Moisturizer - Won't clog pores",
    "Mattifying Primer with SPF - Reduces shine",
  ],
  "Sensitive-Redness": [
    "Gentle Milk Cleanser - Non-irritating",
    "Centella Asiatica Serum - Soothes inflammation",
    "Barrier-Repair Moisturizer - Strengthens skin",
    "Mineral Sunscreen SPF 30 - Safer for sensitive skin",
  ],
}

export default function SkincareAnalyzer() {
  const [skinType, setSkinType] = useState("")
  const [concern, setConcern] = useState("")
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [products, setProducts] = useState<string[] | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (err) {
      console.error("Camera access denied:", err)
      alert("Please allow camera access to use face scanning")
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
      setCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d")
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height)
        // In production, you would send this to an AI model for analysis
        // For now, we'll prompt the user to select their skin profile
        stopCamera()
        alert("Photo captured! Please select your skin type and main concern for analysis.")
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!skinType || !concern) return

    setLoading(true)
    try {
      const response = await fetch("/api/skincare-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skinType, concern }),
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Skincare Analyzer</h1>
            <p className="text-lg text-muted-foreground">
              Get personalized skincare recommendations powered by dermatologist insights and AI.
            </p>
          </div>

          {/* Face Scanning Section */}
          {!submitted && (
            <Card className="bg-card border-border p-6 mb-8 animate-fade-in">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Camera size={20} />
                  Face Scan (Optional)
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Enable camera to scan your face for initial skin analysis, or skip to manual input.
                </p>

                {!cameraActive ? (
                  <Button onClick={startCamera} variant="outline" className="w-full mb-4 bg-transparent">
                    <Camera size={18} className="mr-2" />
                    Enable Camera
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg bg-black" />
                    <canvas ref={canvasRef} className="hidden" width={640} height={480} />
                    <div className="flex gap-2">
                      <Button onClick={capturePhoto} className="flex-1 bg-primary hover:bg-primary/90">
                        <Upload size={18} className="mr-2" />
                        Capture
                      </Button>
                      <Button onClick={stopCamera} variant="outline" className="flex-1 bg-transparent">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="text-xl font-semibold mb-4">Or Tell Us About Your Skin</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Skin Type */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Skin Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {skinTypeOptions.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSkinType(type)}
                          className={`p-3 rounded-lg font-medium transition-all ${
                            skinType === type
                              ? "bg-primary text-primary-foreground shadow-lg"
                              : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Main Concern */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Main Concern</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {concernOptions.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setConcern(c)}
                          className={`p-3 rounded-lg font-medium transition-all ${
                            concern === c
                              ? "bg-accent text-accent-foreground shadow-lg"
                              : "bg-secondary/50 text-foreground hover:bg-secondary border border-border"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={!skinType || !concern || loading}
                  >
                    {loading ? (
                      <>
                        <Loader size={20} className="mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Heart size={20} className="mr-2" />
                        Get My Routine
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </Card>
          )}

          {/* Recommendation Result */}
          {submitted && recommendation && (
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/30 p-8 animate-slide-up">
              <div className="flex gap-4">
                <Heart className="text-primary flex-shrink-0 mt-1" size={24} />
                <div className="w-full">
                  <h2 className="text-2xl font-bold mb-4">Your AI-Generated Skincare Plan</h2>
                  <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
                    <div className="text-foreground/90 whitespace-pre-wrap leading-relaxed">{recommendation}</div>
                  </div>

                  {/* Disclaimer */}
                  <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-lg p-4 flex gap-3 mb-6">
                    <AlertCircle className="text-yellow-700 dark:text-yellow-500 flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-sm text-yellow-900 dark:text-yellow-300">
                      This AI-generated plan is inspired by dermatologist practices. For persistent skin issues, consult
                      a licensed dermatologist.
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      setSkinType("")
                      setConcern("")
                      setSubmitted(false)
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Try Another Analysis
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
