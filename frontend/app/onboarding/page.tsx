"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Check } from "lucide-react"
import { useRouter } from "next/navigation"

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    role: "",
    background: "",
    goals: [],
    availability: "",
    language: "en",
    companies: [] as string[]
  })

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const toggleCompany = (company: string) => {
    setFormData(prev => {
      const companies = prev.companies.includes(company)
        ? prev.companies.filter(c => c !== company)
        : [...prev.companies, company].slice(0, 3) // Max 3
      return { ...prev, companies }
    })
  }

  const handleFinish = () => {
    // Submit to API (mock for now)
    console.log("Submitting onboarding data:", formData)
    router.push("/dashboard")
  }

  const totalSteps = 5;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Welcome to CampusToHire</CardTitle>
          <CardDescription>Step {step} of {totalSteps}: Let's personalize your learning journey.</CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">What represents you best?</h3>
              <div className="grid gap-2">
                {["Final Year CS Student", "Tier-2/3 College Student", "Non-CS Transition", "Working Professional"].map((bg) => (
                  <Button
                    key={bg}
                    variant={formData.background === bg ? "default" : "outline"}
                    className="justify-start text-left"
                    onClick={() => setFormData({ ...formData, background: bg })}
                  >
                    {bg}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Which role are you targeting?</h3>
              <div className="grid grid-cols-2 gap-2">
                {["SDE", "Cloud Engineer", "Data Analyst", "DevOps", "QA", "ML Engineer"].map((role) => (
                  <Button
                    key={role}
                    variant={formData.role === role ? "default" : "outline"}
                    onClick={() => setFormData({ ...formData, role })}
                  >
                    {role}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Select your preferred language for learning</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { code: "en", label: "English" },
                  { code: "hi", label: "Hindi (हिंदी)" },
                  { code: "ta", label: "Tamil (தமிழ்)" },
                  { code: "te", label: "Telugu (తెలుగు)" }
                ].map((lang) => (
                  <Button
                    key={lang.code}
                    variant={formData.language === lang.code ? "default" : "outline"}
                    onClick={() => setFormData({ ...formData, language: lang.code })}
                  >
                    {lang.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
               <h3 className="text-lg font-medium">How much time can you dedicate daily?</h3>
               <div className="grid gap-2">
                 {["1-2 hours", "3-4 hours", "5+ hours"].map((time) => (
                   <Button
                     key={time}
                     variant={formData.availability === time ? "default" : "outline"}
                     onClick={() => setFormData({ ...formData, availability: time })}
                   >
                     {time}
                   </Button>
                 ))}
               </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Select top 3 target companies</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Amazon", "Google", "Microsoft", "Flipkart", "Infosys", "TCS", "Zoho", "Swiggy"].map((company) => (
                  <Button
                    key={company}
                    variant={formData.companies.includes(company) ? "default" : "outline"}
                    onClick={() => toggleCompany(company)}
                  >
                    {company}
                  </Button>
                ))}
              </div>
              <p className="text-sm text-slate-500">Selected: {formData.companies.join(", ")}</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
            Back
          </Button>
          {step < totalSteps ? (
            <Button onClick={nextStep} disabled={
              (step === 1 && !formData.background) || 
              (step === 2 && !formData.role) ||
              (step === 3 && !formData.language) ||
              (step === 4 && !formData.availability)
            }>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleFinish} disabled={formData.companies.length === 0}>
              Start Learning <Check className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
