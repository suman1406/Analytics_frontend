"use client"

import { useEffect, useState } from "react"
import { fetchData } from "@/lib/api"
import { DashboardCard } from "@/components/dashboard-card"
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts"

interface Outlier {
  post_id: string
  engagement: number
  sentiment: number
  is_outlier: boolean
}

interface FeatureImportance {
  feature: string
  importance: number
}

interface TrendForecast {
  date: string
  actual: number
  forecast: number
  lower_bound: number
  upper_bound: number
}

export default function AdvancedPage() {
  const [outliers, setOutliers] = useState<Outlier[] | null>(null)
  const [featureImportance, setFeatureImportance] = useState<FeatureImportance[] | null>(null)
  const [forecast, setForecast] = useState<TrendForecast[] | null>(null)
  const [loading, setLoading] = useState({
    outliers: true,
    featureImportance: true,
    forecast: true,
  })

  useEffect(() => {

    const fetchOutliers = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to outlierDetection is taking too long. Falling back to mock data."
          )
          controller.abort()
        }, 2000)

        const response = await fetch("http://localhost:4000/api/outlierDetection", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourAuthToken}`, // Uncomment if needed
          },
          signal,
        })
        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error("Failed to fetch outliers")
        }

        const data = await response.json()
        setOutliers(data)
      } catch (error) {
        console.error("Error fetching outliers:", error)
        // Fallback to mock data (using the same key as defined in your mockData)
        const fallbackData = await fetchData<Outlier[]>("outlier_detection")
        setOutliers(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, outliers: false }))
      }
    }

    const fetchFeatureImportance = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to featureImportance is taking too long. Falling back to mock data."
          )
          controller.abort()
        }, 2000)

        const response = await fetch("http://localhost:4000/api/featureImportance", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourAuthToken}`, // Uncomment if needed
          },
          signal,
        })
        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error("Failed to fetch feature importance")
        }

        const data = await response.json()
        setFeatureImportance(data)
      } catch (error) {
        console.error("Error fetching feature importance:", error)
        // Fallback to mock data
        const fallbackData = await fetchData<FeatureImportance[]>("feature_importance")
        setFeatureImportance(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, featureImportance: false }))
      }
    }

    const fetchForecast = async () => {
      try {
        const controller = new AbortController()
        const signal = controller.signal
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to trendForecasting is taking too long. Falling back to mock data."
          )
          controller.abort()
        }, 2000)

        const response = await fetch("http://localhost:4000/api/trendForecasting", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourAuthToken}`, // Uncomment if needed
          },
          signal,
        })
        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error("Failed to fetch trend forecast")
        }

        const data = await response.json()
        setForecast(data)
      } catch (error) {
        console.error("Error fetching trend forecast:", error)
        // Fallback to mock data
        const fallbackData = await fetchData<TrendForecast[]>("trend_forecasting")
        setForecast(fallbackData)
      } finally {
        setLoading((prev) => ({ ...prev, forecast: false }))
      }
    }

    fetchOutliers()
    fetchFeatureImportance()
    fetchForecast()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Advanced Analytics</h1>
      <p className="text-muted-foreground">Machine learning insights and predictions</p>

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardCard
          title="Outlier Detection"
          description="Posts with unusual engagement or sentiment patterns"
          isLoading={loading.outliers}
        >
          {outliers && (
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid />
                <XAxis type="number" dataKey="engagement" name="Engagement" />
                <YAxis type="number" dataKey="sentiment" name="Sentiment" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Legend />
                <Scatter name="Posts" data={outliers.filter((item) => !item.is_outlier)} fill="#8884d8" />
                <Scatter name="Outliers" data={outliers.filter((item) => item.is_outlier)} fill="#ff7300" />
              </ScatterChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Feature Importance"
          description="Factors that influence engagement"
          isLoading={loading.featureImportance}
        >
          {featureImportance && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={featureImportance.sort((a, b) => b.importance - a.importance)}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="feature" width={100} />
                <Tooltip />
                <Legend />
                <Bar dataKey="importance" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Trend Forecasting"
          description="Predicted future engagement trends"
          isLoading={loading.forecast}
          className="md:col-span-2"
        >
          {forecast && (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={forecast} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" name="Actual" stroke="#8884d8" dot={{ r: 5 }} />
                <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#82ca9d" strokeDasharray="5 5" />
                <Line type="monotone" dataKey="upper_bound" name="Upper Bound" stroke="#ffc658" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="lower_bound" name="Lower Bound" stroke="#ff8042" strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>
      </div>
    </div>
  )
}

