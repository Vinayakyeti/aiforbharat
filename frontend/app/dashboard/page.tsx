"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Circle, Play, Trophy } from "lucide-react"
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, Tooltip } from 'recharts'

const skillData = [
  { subject: 'DSA', A: 65, fullMark: 100 },
  { subject: 'System Design', A: 40, fullMark: 100 },
  { subject: 'Behavioral', A: 80, fullMark: 100 },
  { subject: 'CS Fundamentals', A: 55, fullMark: 100 },
  { subject: 'Problem Solving', A: 70, fullMark: 100 },
  { subject: 'Language (Java)', A: 90, fullMark: 100 },
];

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
    }
  }, [router])

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Student!</h1>
          <p className="text-muted-foreground">You're on track to become an SDE at Amazon in 65 days.</p>
        </div>
        <div className="flex gap-2">
          <Button>Resume Learning</Button>
          <Button variant="outline">View Roadmap</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Daily Plan Card */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Plan</CardTitle>
            <CardDescription>Focus on Dynamic Programming and Leadership Principles today.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "Watch: Intro to DP (Tabulation)", time: "30 min", type: "Theory", status: "completed" },
                { title: "Solve: Climbing Stairs (LeetCode)", time: "45 min", type: "Practice", status: "pending" },
                { title: "Read: Amazon Leadership Principles - Ownership", time: "15 min", type: "Behavioral", status: "pending" },
                { title: "Review: Binary Search Trees", time: "20 min", type: "Revision", status: "pending" },
              ].map((task, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-slate-50">
                  <div className="flex items-center gap-3">
                    {task.status === "completed" ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400" />
                    )}
                    <div>
                      <h4 className={`font-medium ${task.status === "completed" ? "line-through text-slate-500" : "text-slate-900"}`}>{task.title}</h4>
                      <div className="flex gap-2 text-xs text-slate-500">
                        <span className="bg-white px-2 py-0.5 rounded border">{task.time}</span>
                        <span className="bg-white px-2 py-0.5 rounded border capitalize">{task.type}</span>
                      </div>
                    </div>
                  </div>
                  {task.status !== "completed" && (
                    <Button size="sm" variant="ghost">Start <Play className="ml-1 h-3 w-3" /></Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Gap Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Analysis</CardTitle>
            <CardDescription>Your current proficiency vs target role.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Radar
                  name="Current Level"
                  dataKey="A"
                  stroke="#2563eb"
                  fill="#2563eb"
                  fillOpacity={0.4}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Quick Stats */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Streak</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 Days</div>
            <p className="text-xs text-slate-500">+2 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Problems Solved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-slate-500">Top 10% in your college</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mock Interview</CardTitle>
            <Trophy className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78/100</div>
            <p className="text-xs text-slate-500">Last session score</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
