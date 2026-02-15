"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Circle, Clock, Lock, Play, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock Data for Roadmap
const roadmapData = [
  {
    id: "m1",
    title: "Foundations of Computer Science",
    description: "Master the basics of programming, data structures, and algorithms.",
    status: "completed",
    weeks: "Weeks 1-3",
    modules: [
      { id: "mod1", title: "Introduction to Java/C++", status: "completed", type: "Theory" },
      { id: "mod2", title: "Basic Data Structures (Arrays, Strings)", status: "completed", type: "Practice" },
      { id: "mod3", title: "Time & Space Complexity", status: "completed", type: "Theory" },
    ]
  },
  {
    id: "m2",
    title: "Data Structures Deep Dive",
    description: "In-depth study of linear and non-linear data structures.",
    status: "in-progress",
    weeks: "Weeks 4-6",
    progress: 45, // percentage
    modules: [
      { id: "mod4", title: "Linked Lists & Stacks", status: "completed", type: "Practice" },
      { id: "mod5", title: "Queues & HashMaps", status: "in-progress", type: "Practice" },
      { id: "mod6", title: "Trees & Graphs Introduction", status: "locked", type: "Theory" },
    ]
  },
  {
    id: "m3",
    title: "Advanced Algorithms",
    description: "Tackling complex problems with dynamic programming and graph algorithms.",
    status: "locked",
    weeks: "Weeks 7-9",
    modules: [
      { id: "mod7", title: "Dynamic Programming", status: "locked", type: "Theory" },
      { id: "mod8", title: "Graph Algorithms (BFS/DFS)", status: "locked", type: "Practice" },
      { id: "mod9", title: "Greedy Algorithms", status: "locked", type: "Practice" },
    ]
  },
  {
    id: "m4",
    title: "System Design & Architecture",
    description: "Learn how to design scalable systems.",
    status: "locked",
    weeks: "Weeks 10-11",
    modules: [
      { id: "mod10", title: "HLD Basics (Load Balancing, Caching)", status: "locked", type: "System Design" },
      { id: "mod11", title: "Database Design (SQL vs NoSQL)", status: "locked", type: "System Design" },
    ]
  },
  {
    id: "m5",
    title: "Mock Interviews & Final Prep",
    description: "Simulate real interview scenarios and polish your skills.",
    status: "locked",
    weeks: "Weeks 12",
    modules: [
      { id: "mod12", title: "Behavioral Interview Prep", status: "locked", type: "Behavioral" },
      { id: "mod13", title: "Full Mock Interview 1", status: "locked", type: "Mock" },
    ]
  }
]

export default function RoadmapPage() {
  const router = useRouter()
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>("m2");

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
    }
  }, [router])

  const toggleMilestone = (id: string) => {
    setExpandedMilestone(expandedMilestone === id ? null : id);
  }

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Your Learning Roadmap</h1>
          <p className="text-muted-foreground">Target Role: SDE at Amazon • Estimated Completion: 12 Weeks</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Clock className="h-4 w-4" />
          Recalculate Schedule
        </Button>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-4 md:ml-6 space-y-12 pb-12">
        {roadmapData.map((milestone, index) => {
          const isCompleted = milestone.status === "completed";
          const isInProgress = milestone.status === "in-progress";
          const isLocked = milestone.status === "locked";

          return (
            <div key={milestone.id} className="relative pl-8 md:pl-12">
              {/* Timeline Dot */}
              <div
                className={cn(
                  "absolute -left-[9px] top-6 h-5 w-5 rounded-full border-4 transition-colors z-10",
                  // Timeline Dot
                  milestone.status === "completed" ? "border-purple-600 bg-background" : // Purple for completed
                  milestone.status === "in-progress" ? "border-orange-500 bg-background" : // Orange for progress
                  "border-muted bg-muted"
                )}
              />

              {/* Card */}
              <div
                  className={cn(
                    "mb-8 rounded-lg border bg-card text-card-foreground shadow-sm transition-all",
                    milestone.status === "in-progress" && "ring-2 ring-orange-200 dark:ring-orange-900 shadow-md"
                  )}
              >
                <div className="p-6 cursor-pointer" onClick={() => toggleMilestone(milestone.id)}>
                   <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn(
                          "text-xs font-semibold px-2.5 py-0.5 rounded-full border",
                          milestone.status === "completed" ? "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800" :
                          milestone.status === "in-progress" ? "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800" :
                          "bg-muted text-muted-foreground border-transparent"
                        )}>
                          {milestone.weeks}
                        </span>
                        {milestone.status === "completed" && <CheckCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                        {milestone.status === "locked" && <Lock className="h-4 w-4 text-muted-foreground" />}
                      </div>
                      <h3 className={cn("text-lg font-semibold leading-none tracking-tight", milestone.status === "locked" ? "text-muted-foreground" : "text-foreground")}>
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                     <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                      {expandedMilestone === milestone.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                   {milestone.status === "in-progress" && (
                    <div className="mt-4 space-y-2">
                       <div className="flex justify-between text-xs text-muted-foreground">
                         <span>Progress</span>
                         <span>{milestone.progress}%</span>
                       </div>
                       <div className="w-full bg-secondary rounded-full h-2">
                         <div className="bg-orange-500 h-2 rounded-full transition-all" style={{ width: `${milestone.progress}%` }}></div>
                       </div>
                    </div>
                  )}
                </div>
                
                {expandedMilestone === milestone.id && (
                  <div className="px-6 pb-6 pt-0">
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-foreground">Modules</h4>
                      <div className="space-y-2">
                        {milestone.modules.map((module: any) => (
                           <div key={module.id} className="group flex items-center justify-between p-3 rounded-md bg-muted/50 border border-transparent hover:border-border transition-colors">
                             <div className="flex items-center gap-3">
                                {module.status === "completed" ? (
                                  <CheckCircle className="h-4 w-4 text-purple-600 dark:text-purple-400 shrink-0" />
                                ) : module.status === "locked" ? (
                                  <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
                                ) : (
                                  <Circle className="h-4 w-4 text-orange-500 shrink-0" />
                                )}
                                <span className={cn("text-sm font-medium", module.status === "completed" && "text-muted-foreground line-through decoration-muted-foreground/50", module.status === "locked" && "text-muted-foreground")}>
                                  {module.title}
                                </span>
                             </div>
                             
                             <div className="flex items-center gap-2">
                               {module.type && (
                                 <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider font-semibold text-muted-foreground bg-background px-2 py-0.5 rounded border">
                                   {module.type}
                                 </span>
                               )}
                               
                               {module.status !== "locked" && module.status !== "completed" && (
                                 <Button size="sm" variant="default" className="h-7 text-xs bg-orange-600 hover:bg-orange-700 text-white border-0">
                                   Start <Play className="ml-1 h-3 w-3" />
                                 </Button>
                               )}
                                {module.status === "completed" && (
                                 <Button size="sm" variant="ghost" className="h-7 text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-900/20">
                                   Review
                                 </Button>
                               )}
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
