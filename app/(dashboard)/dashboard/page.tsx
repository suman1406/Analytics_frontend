
"use client"

import { useEffect, useState } from "react"
import { fetchData } from "@/lib/api"
import { DashboardCard } from "@/components/dashboard-card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface SummaryData {
  total_posts: number
  total_engagement: number
  average_engagement: number
  time_period: string
}

interface SentimentSummary {
  positive: number
  neutral: number
  negative: number
}

interface EngagementStats {
  likes: number
  comments: number
  shares: number
  total: number
}

interface HourlySummary {
  hour: number
  posts: number
  engagement: number
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<SummaryData | null>(null)
  const [sentiment, setSentiment] = useState<SentimentSummary | null>(null)
  const [engagementStats, setEngagementStats] = useState<EngagementStats | null>(null)
  const [hourlySummary, setHourlySummary] = useState<HourlySummary[] | null>(null)
  const [loading, setLoading] = useState({
    summary: true,
    sentiment: true,
    engagement: true,
    hourly: true,
  })

  useEffect(() => {

    const fetchSummary = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn("API call to summary is taking too long. Falling back to mock data.")
          controller.abort()
        }, 2000)
    
        const response = await fetch("http://localhost:4000/api/summary", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          signal,
        })
        clearTimeout(timeoutId)
    
        if (!response.ok) throw new Error("Failed to fetch summary")
        const data = await response.json()
        setSummary(data)
      } catch (error) {
        console.error("Error fetching summary:", error)
        const fallbackData = await fetchData<SummaryData>("summary")
        setSummary(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, summary: false }))
      }
    }
    
    const fetchSentiment = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn("API call to sentiment_summary is taking too long. Falling back to mock data.")
          controller.abort()
        }, 2000)
    
        const response = await fetch("http://localhost:4000/api/sentiment_summary", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          signal,
        })
        clearTimeout(timeoutId)
    
        if (!response.ok) throw new Error("Failed to fetch sentiment")
        const data = await response.json()
        setSentiment(data)
      } catch (error) {
        console.error("Error fetching sentiment:", error)
        const fallbackData = await fetchData<SentimentSummary>("sentiment_summary")
        setSentiment(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, sentiment: false }))
      }
    }
    
    const fetchEngagement = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn("API call to combined_engagement_stats is taking too long. Falling back to mock data.")
          controller.abort()
        }, 2000)
    
        const response = await fetch("http://localhost:4000/api/combined_engagement_stats", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          signal,
        })
        clearTimeout(timeoutId)
    
        if (!response.ok) throw new Error("Failed to fetch engagement stats")
        const data = await response.json()
        setEngagementStats(data)
      } catch (error) {
        console.error("Error fetching engagement stats:", error)
        const fallbackData = await fetchData<EngagementStats>("combined_engagement_stats")
        setEngagementStats(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, engagement: false }))
      }
    }
    
    const fetchHourlySummary = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn("API call to combined_hourly_summary is taking too long. Falling back to mock data.")
          controller.abort()
        }, 2000)
    
        const response = await fetch("http://localhost:4000/api/combined_hourly_summary", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          signal,
        })
        clearTimeout(timeoutId)
    
        if (!response.ok) throw new Error("Failed to fetch hourly summary")
        const data = await response.json()
        setHourlySummary(data)
      } catch (error) {
        console.error("Error fetching hourly summary:", error)
        const fallbackData = await fetchData<HourlySummary[]>("combined_hourly_summary")
        setHourlySummary(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, hourly: false }))
      }
    }    

    fetchSummary()
    fetchSentiment()
    fetchEngagement()
    fetchHourlySummary()
  }, [])

  // Colors for sentiment pie chart
  const COLORS = ["#4caf50", "#9e9e9e", "#f44336"]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground">Overview of your social media analytics</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {summary && (
          <>
            <DashboardCard title="Total Posts" isLoading={loading.summary}>
              <div className="text-3xl font-bold">{summary.total_posts}</div>
              <p className="text-sm text-muted-foreground">{summary.time_period}</p>
            </DashboardCard>

            <DashboardCard title="Total Engagement" isLoading={loading.summary}>
              <div className="text-3xl font-bold">{summary.total_engagement}</div>
              <p className="text-sm text-muted-foreground">{summary.time_period}</p>
            </DashboardCard>

            <DashboardCard title="Average Engagement" isLoading={loading.summary}>
              <div className="text-3xl font-bold">{summary.average_engagement}</div>
              <p className="text-sm text-muted-foreground">Per post</p>
            </DashboardCard>

            <DashboardCard title="Time Period" isLoading={loading.summary}>
              <div className="text-3xl font-bold">{summary.time_period}</div>
              <p className="text-sm text-muted-foreground">Analysis period</p>
            </DashboardCard>
          </>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Sentiment Analysis"
          description="Distribution of sentiment in posts"
          isLoading={loading.sentiment}
        >
          {sentiment && (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Positive", value: sentiment.positive },
                    { name: "Neutral", value: sentiment.neutral },
                    { name: "Negative", value: sentiment.negative },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {[
                    { name: "Positive", value: sentiment.positive },
                    { name: "Neutral", value: sentiment.neutral },
                    { name: "Negative", value: sentiment.negative },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard title="Engagement Breakdown" description="Types of engagement" isLoading={loading.engagement}>
          {engagementStats && (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Likes", value: engagementStats.likes },
                  { name: "Comments", value: engagementStats.comments },
                  { name: "Shares", value: engagementStats.shares },
                ]}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard title="Hourly Activity" description="Posts and engagement by hour" isLoading={loading.hourly}>
          {hourlySummary && (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlySummary} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="posts" stroke="#8884d8" activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="engagement" stroke="#82ca9d" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>
      </div>
    </div>
  )
}