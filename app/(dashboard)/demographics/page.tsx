"use client"

import { useEffect, useState } from "react"
import { fetchData } from "@/lib/api"
import { DashboardCard } from "@/components/dashboard-card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

interface DemographicsSummary {
  age_groups: { [key: string]: number }
  gender: { [key: string]: number }
  locations: { [key: string]: number }
}

interface PlatformComparison {
  platform: string
  posts: number
  engagement: number
  sentiment_score: number
}

interface AuthorComparison {
  author_id: string
  posts: number
  engagement: number
  sentiment_score: number
}

export default function DemographicsPage() {
  const [demographics, setDemographics] = useState<DemographicsSummary | null>(null)
  const [platforms, setPlatforms] = useState<PlatformComparison[] | null>(null)
  const [authors, setAuthors] = useState<AuthorComparison[] | null>(null)
  const [loading, setLoading] = useState({
    demographics: true,
    platforms: true,
    authors: true,
  })

  useEffect(() => {
    const fetchDemographics = async () => {
      try {
        console.log("Fetching demographics data...")

        const data = await fetchData<DemographicsSummary>("demographics_summary")

        setDemographics(data) // Store the retrieved mock data
      } catch (error) {
        console.error("Error fetching demographics:", error)
      } finally {
        setLoading((prev) => ({ ...prev, demographics: false }))
      }
    }

    const fetchPlatforms = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to platform_comparison is taking too long. Falling back to mock data."
          )
          controller.abort()
        }, 2000)

        const response = await fetch("http://localhost:4000/api/platform_comparison", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        })
        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error("Failed to fetch platform comparison")
        }

        const data = await response.json()
        setPlatforms(data)
      } catch (error) {
        console.error("Error fetching platform comparison:", error)
        // Fallback to mock data using the same fetchData method
        const fallbackData = await fetchData<PlatformComparison[]>("platform_comparison")
        setPlatforms(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, platforms: false }))
      }
    }

    const fetchAuthors = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to author_comparison is taking too long. Falling back to mock data."
          )
          controller.abort()
        }, 2000)

        const response = await fetch("http://localhost:4000/api/author_comparison", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        })
        clearTimeout(timeoutId)

        // if (!response.ok) {
        //   throw new Error("Failed to fetch author comparison")
        // }

        const data = await response.json()
        setAuthors((data as AuthorComparison[]).slice(0, 10))
      } catch (error) {
        console.error("Error fetching author comparison:", error)
        // Fallback to mock data using the same fetchData method
        const fallbackData = await fetchData<AuthorComparison[]>("author_comparison")
        setAuthors(fallbackData.slice(0, 10))
      } finally {
        setLoading((prev) => ({ ...prev, authors: false }))
      }
    }

    fetchDemographics()
    fetchPlatforms()
    fetchAuthors()
  }, [])

  // Colors for pie charts
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Demographics</h1>
      <p className="text-muted-foreground">Audience demographics and platform comparisons</p>

      {demographics && (
        <div className="grid gap-6 md:grid-cols-3">
          <DashboardCard title="Age Distribution" description="Audience by age group" isLoading={loading.demographics}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={Object.entries(demographics.age_groups).map(([age, value]) => ({
                    name: age,
                    value,
                  }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {Object.entries(demographics.age_groups).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </DashboardCard>

          <DashboardCard title="Gender Distribution" description="Audience by gender" isLoading={loading.demographics}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={Object.entries(demographics.gender).map(([gender, value]) => ({
                    name: gender,
                    value,
                  }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {Object.entries(demographics.gender).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </DashboardCard>

          <DashboardCard
            title="Geographic Distribution"
            description="Audience by location"
            isLoading={loading.demographics}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={Object.entries(demographics.locations)
                  .map(([location, value]) => ({
                    name: location,
                    value,
                  }))
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 5)}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardCard
          title="Platform Comparison"
          description="Performance across different platforms"
          isLoading={loading.platforms}
        >
          {platforms && (
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={platforms}>
                <PolarGrid />
                <PolarAngleAxis dataKey="platform" />
                <PolarRadiusAxis angle={30} domain={[0, "auto"]} />
                <Radar name="Posts" dataKey="posts" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Radar name="Engagement" dataKey="engagement" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                <Radar name="Sentiment" dataKey="sentiment_score" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Top Authors"
          description="Performance of top content creators"
          isLoading={loading.authors}
        >
          {authors && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={authors} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="author_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="posts" stackId="a" fill="#8884d8" />
                <Bar dataKey="engagement" stackId="a" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>
      </div>
    </div>
  )
}

