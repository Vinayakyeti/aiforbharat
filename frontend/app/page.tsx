"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, CheckCircle, Target, Trophy, Laptop, Code, Users, Star, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-900/20"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[100px] dark:bg-purple-900/20"></div>
        </div>

        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Hero Content */}
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
              >
                <Star className="mr-2 h-3.5 w-3.5 fill-blue-500 text-blue-500" />
                #1 AI Career Platform for Students
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
              >
                Your Dream Job <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                  Is Just a Plan Away
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0"
              >
                Stop guessing what to study. Get a personalized, AI-generated roadmap tailored to your target company and role. Master DSA, System Design, and more.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Link href="/onboarding" className="w-full sm:w-auto">
                  <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25">
                    Start For Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/demo" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg w-full sm:w-auto rounded-full border-2">
                    How it Works
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>AI-Powered Plans</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Mock Interviews</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex-1 w-full max-w-[600px] lg:max-w-none relative"
            >
              <div className="relative rounded-2xl border bg-background/50 backdrop-blur-sm p-2 shadow-2xl ring-1 ring-white/10 dark:ring-white/5">
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b pb-4">
                      <div>
                        <h3 className="font-semibold text-lg">My Daily Plan</h3>
                        <p className="text-sm text-muted-foreground">Day 14 of 90 • SDE Prep</p>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold dark:bg-blue-900/30 dark:text-blue-400">
                        85%
                      </div>
                    </div>
                    <div className="space-y-3">
                      {[
                        { title: "Minimize Maximum Pair Sum (array)", type: "DSA", status: "completed" },
                        { title: "Design a URL Shortener", type: "System Design", status: "progress" },
                        { title: "Mock Interview with AI", type: "Practice", status: "locked" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-transparent hover:border-border transition-colors">
                          <div className={`h-2 w-2 rounded-full ${item.status === 'completed' ? 'bg-green-500' : item.status === 'progress' ? 'bg-orange-500' : 'bg-slate-300'}`} />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{item.title}</p>
                            <p className="text-xs text-muted-foreground">{item.type}</p>
                          </div>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 rounded-lg border bg-background p-4 shadow-xl hidden sm:block animate-bounce-slow">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 dark:bg-green-900/30 dark:text-green-400">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Offer Received!</p>
                      <p className="text-xs text-muted-foreground">Amazon SDE-1</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[ 
              { label: "Active Students", value: "10,000+" },
              { label: "Problems Solved", value: "500k+" },
              { label: "Companies Cracked", value: "150+" },
              { label: "Success Rate", value: "92%" }
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-3xl font-bold text-foreground">{stat.value}</h3>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-background relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold md:text-5xl">
              Complete Prep Ecosystem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We don't just give you a list of questions. We provide a structured environment to learn, practice, and track your progress.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard 
              icon={<Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />}
              title="Smart Roadmap Generation"
              description="Our AI analyzes your current skill level and generates a week-by-week plan to get you interview-ready."
              color="bg-blue-50 dark:bg-blue-900/10"
            />
            <FeatureCard 
              icon={<Code className="h-8 w-8 text-purple-600 dark:text-purple-400" />}
              title="Interactive Coding Environment"
              description="Solve problems directly in the browser with our built-in IDE supporting 10+ languages."
              color="bg-purple-50 dark:bg-purple-900/10"
            />
            <FeatureCard 
              icon={<TrendingUp className="h-8 w-8 text-orange-600 dark:text-orange-400" />}
              title="Progress Analytics"
              description="Visual dashboards to track your consistency, problem-solving speed, and topic mastery."
              color="bg-orange-50 dark:bg-orange-900/10"
            />
             <FeatureCard 
              icon={<Laptop className="h-8 w-8 text-pink-600 dark:text-pink-400" />}
              title="System Design Boards"
              description="Practice HLD/LLD with an interactive whiteboard tool designed for system design interviews."
              color="bg-pink-50 dark:bg-pink-900/10"
            />
            <FeatureCard 
              icon={<Users className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />}
              title="AI Mock Interviews"
              description="Get grilled by an AI interviewer that provides real-time feedback on your communication and code."
              color="bg-indigo-50 dark:bg-indigo-900/10"
            />
            <FeatureCard 
              icon={<Trophy className="h-8 w-8 text-yellow-500 dark:text-yellow-400" />}
              title="Company Specific Sets"
              description="Curated problem sets asked in top product-based companies like Google, Amazon, and Microsoft."
              color="bg-yellow-50 dark:bg-yellow-900/10"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 px-6 py-16 sm:px-12 sm:py-24 text-center shadow-2xl">
             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-black/10 blur-3xl"></div>
             
             <div className="relative z-10 space-y-6">
               <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                 Ready to crack your dream job?
               </h2>
               <p className="mx-auto max-w-xl text-lg text-blue-100">
                 Join thousands of students who have already secured offers from top tech companies. Start your free trial today.
               </p>
               <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                 <Link href="/register">
                   <Button size="lg" variant="secondary" className="h-12 px-8 text-lg font-semibold text-blue-700 hover:bg-white">
                     Get Started Now
                   </Button>
                 </Link>
               </div>
             </div>
          </div>
        </div>
      </section>
      
      <footer className="mt-auto border-t bg-muted/20 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 mb-8 text-sm">
           <div className="space-y-4">
             <div className="flex items-center gap-2 text-xl font-bold">
               <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
               <span>CampusToHire</span>
             </div>
             <p className="text-muted-foreground">Making tech careers accessible to everyone through personalized AI guidance.</p>
           </div>
           <div>
             <h4 className="font-semibold mb-4">Product</h4>
             <ul className="space-y-2 text-muted-foreground">
               <li>Features</li>
               <li>Pricing</li>
               <li>Roadmap</li>
             </ul>
           </div>
           <div>
             <h4 className="font-semibold mb-4">Resources</h4>
             <ul className="space-y-2 text-muted-foreground">
               <li>Blog</li>
               <li>Success Stories</li>
               <li>Community</li>
             </ul>
           </div>
           <div>
             <h4 className="font-semibold mb-4">Legal</h4>
             <ul className="space-y-2 text-muted-foreground">
               <li>Privacy</li>
               <li>Terms</li>
             </ul>
           </div>
        </div>
        <div className="text-center text-muted-foreground border-t pt-8 text-sm">
          <p>&copy; 2026 CampusToHire. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${color} transition-transform group-hover:scale-110`}>
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
