"use client"

import { useState } from "react"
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
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>("m2");

  const toggleMilestone = (id: string) => {
    setExpandedMilestone(expandedMilestone === id ? null : id);
  }

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Learning Roadmap</h1>
          <p className="text-slate-500">Target Role: SDE at Amazon • Estimated Completion: 12 Weeks</p>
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
                  "absolute -left-[9px] top-6 h-5 w-5 rounded-full border-4 transition-colors",
                  isCompleted ? "border-green-500 bg-white" :
                  isInProgress ? "border-blue-500 bg-white" :
                  "border-slate-300 bg-slate-100"
                )}
              />

              {/* Card */}
              <Card className={cn("transition-all", isInProgress && "ring-2 ring-blue-100 shadow-md")}>
                <CardHeader className="cursor-pointer pb-2" onClick={() => toggleMilestone(milestone.id)}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn(
                          "text-xs font-semibold px-2 py-0.5 rounded",
                          isCompleted ? "bg-green-100 text-green-700" :
                          isInProgress ? "bg-blue-100 text-blue-700" :
                          "bg-slate-100 text-slate-600"
                        )}>
                          {milestone.weeks}
                        </span>
                        {isCompleted && <CheckCircle className="h-4 w-4 text-green-600" />}
                        {isLocked && <Lock className="h-4 w-4 text-slate-400" />}
                      </div>
                      <CardTitle className={cn(isLocked ? "text-slate-500" : "text-slate-900")}>
                        {milestone.title}
                      </CardTitle>
                      <CardDescription>{milestone.description}</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      {expandedMilestone === milestone.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                  {isInProgress && (
                     <div className="mt-4 w-full bg-slate-100 rounded-full h-2">
                       <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${milestone.progress}%` }}></div>
                     </div>
                  )}
                </CardHeader>
                
                {expandedMilestone === milestone.id && (
                  <CardContent className="pt-0">
                    <div className="mt-4 space-y-2">
                      <h4 className="text-sm font-medium text-slate-900">Modules</h4>
                      <div className="space-y-2">
                        {milestone.modules.map((module) => (
                          <div key={module.id} className="flex items-center justify-between p-3 rounded-md bg-slate-50 border border-slate-100">
                             <div className="flex items-center gap-3">
                                {module.status === "completed" ? (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                ) : module.status === "locked" ? (
                                  <Lock className="h-4 w-4 text-slate-300" />
                                ) : (
                                  <Circle className="h-4 w-4 text-blue-500" />
                                )}
                                <span className={cn("text-sm", module.status === "completed" && "text-slate-500 line-through", module.status === "locked" && "text-slate-400")}>
                                  {module.title}
                                </span>
                             </div>
                             {module.status !== "locked" && module.status !== "completed" && (
                               <Button size="sm" variant="default" className="h-7 text-xs">
                                 Start <Play className="ml-1 h-3 w-3" />
                               </Button>
                             )}
                              {module.status === "completed" && (
                               <Button size="sm" variant="ghost" className="h-7 text-xs text-green-600 hover:text-green-700">
                                 Review
                               </Button>
                             )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          )
        })}
      </div>
    </div>
  )
}
