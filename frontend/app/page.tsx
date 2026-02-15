import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, CheckCircle, Target, Trophy } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Hero Section */}
      <section className="bg-slate-50 py-20 px-4 text-center sm:py-32 lg:px-6">
        <div className="mx-auto max-w-4xl space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            From Campus to <span className="text-blue-600">Company</span> in 90 Days
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 sm:text-xl">
            Your personalized, AI-driven roadmap to land your dream tech job. 
            Tailored to your skills, customized for your goals.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Link href="/onboarding">
              <Button size="lg" className="h-12 w-full px-8 text-lg sm:w-auto">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="h-12 w-full px-8 text-lg sm:w-auto">
                Existing Student
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Everything you need closer to your goal
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard 
              icon={<Target className="h-8 w-8 text-blue-600" />}
              title="Personalized Roadmap"
              description="Review your skills and get a custom path generated instantly with AI."
            />
            <FeatureCard 
              icon={<CheckCircle className="h-8 w-8 text-green-600" />}
              title="Daily Action Plans"
              description="Bite-sized daily tasks that keep you consistent without burnout."
            />
            <FeatureCard 
              icon={<Trophy className="h-8 w-8 text-yellow-500" />}
              title="Mock Interviews"
              description="Practice with AI interviewers that simulate real company rounds."
            />
          </div>
        </div>
      </section>
      
      <footer className="mt-auto border-t bg-slate-50 py-8 text-center text-slate-500">
        <p>&copy; 2026 CampusToHire. All rights reserved.</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  )
}
