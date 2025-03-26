"use client"

import { useEffect, useState } from "react"
import { fetchData } from "@/lib/api"
import { DashboardCard } from "@/components/dashboard-card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts"

interface TrendingHashtag {
  hashtag: string
  count: number
  engagement: number
}

interface EngagementDistribution {
  engagement_level: string
  count: number
}

interface EngagementByTime {
  hour: number
  engagement: number
  posts: number
}

interface TrendAnalysis {
  date: string
  value: number
  trend: number
}

export default function TrendsPage() {
  const [hashtags, setHashtags] = useState<TrendingHashtag[] | null>(null)
  const [engagementDist, setEngagementDist] = useState<EngagementDistribution[] | null>(null)
  const [timeEngagement, setTimeEngagement] = useState<EngagementByTime[] | null>(null)
  const [trends, setTrends] = useState<TrendAnalysis[] | null>(null)
  const [loading, setLoading] = useState({
    hashtags: true,
    engagementDist: true,
    timeEngagement: true,
    trends: true,
  })

  useEffect(() => {
    const fetchHashtags = async () => {
      try {
        const controller = new AbortController();
        const signal = controller.signal;
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to trending_hashtags is taking too long. Falling back to mock data."
          );
          controller.abort();
        }, 2000);
    
        const response = await fetch("http://localhost:4000/api/trending_hashtags", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourAuthToken}`, // Uncomment if needed
          },
          signal,
        });
        clearTimeout(timeoutId);
    
        if (!response.ok) {
          throw new Error("Failed to fetch trending hashtags");
        }
    
        const data = await response.json();
        setHashtags(data.slice(0, 10)); // Top 10 hashtags
      } catch (error) {
        console.error("Error fetching trending hashtags:", error);
        // Fallback to mock data
        const fallbackData = await fetchData<TrendingHashtag[]>("trending_hashtags");
        setHashtags(fallbackData.slice(0, 10));
      } finally {
        setLoading((prev) => ({ ...prev, hashtags: false }));
      }
    };
    
    const fetchEngagementDist = async () => {
      try {
        const controller = new AbortController();
        const signal = controller.signal;
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to engagement_distribution is taking too long. Falling back to mock data."
          );
          controller.abort();
        }, 2000);
    
        const response = await fetch("http://localhost:4000/api/engagement_distribution", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        });
        clearTimeout(timeoutId);
    
        if (!response.ok) {
          throw new Error("Failed to fetch engagement distribution");
        }
    
        const data = await response.json();
        setEngagementDist(data);
      } catch (error) {
        console.error("Error fetching engagement distribution:", error);
        // Fallback to mock data
        const fallbackData = await fetchData<EngagementDistribution[]>("engagement_distribution");
        setEngagementDist(fallbackData);
      } finally {
        setLoading((prev) => ({ ...prev, engagementDist: false }));
      }
    };
    
    const fetchTimeEngagement = async () => {
      try {
        const controller = new AbortController();
        const signal = controller.signal;
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to engagement_by_time_of_day is taking too long. Falling back to mock data."
          );
          controller.abort();
        }, 2000);
    
        const response = await fetch("http://localhost:4000/api/engagement_by_time_of_day", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        });
        clearTimeout(timeoutId);
    
        if (!response.ok) {
          throw new Error("Failed to fetch engagement by time of day");
        }
    
        const data = await response.json();
        setTimeEngagement(data);
      } catch (error) {
        console.error("Error fetching time engagement:", error);
        // Fallback to mock data
        const fallbackData = await fetchData<EngagementByTime[]>("engagement_by_time_of_day");
        setTimeEngagement(fallbackData);
      } finally {
        setLoading((prev) => ({ ...prev, timeEngagement: false }));
      }
    };
    
    const fetchTrends = async () => {
      try {
        const controller = new AbortController();
        const signal = controller.signal;
        const timeoutId = setTimeout(() => {
          console.warn(
            "API call to trend_analysis is taking too long. Falling back to mock data."
          );
          controller.abort();
        }, 2000);
    
        const response = await fetch("http://localhost:4000/api/trend_analysis", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        });
        clearTimeout(timeoutId);
    
        if (!response.ok) {
          throw new Error("Failed to fetch trend analysis");
        }
    
        const data = await response.json();
        setTrends(data);
      } catch (error) {
        console.error("Error fetching trend analysis:", error);
        // Fallback to mock data
        const fallbackData = await fetchData<TrendAnalysis[]>("trend_analysis");
        setTrends(fallbackData);
      } finally {
        setLoading((prev) => ({ ...prev, trends: false }));
      }
    };    

    fetchHashtags()
    fetchEngagementDist()
    fetchTimeEngagement()
    fetchTrends()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Trends</h1>
      <p className="text-muted-foreground">Trending topics and engagement patterns</p>

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardCard
          title="Trending Hashtags"
          description="Most popular hashtags by usage and engagement"
          isLoading={loading.hashtags}
        >
          {hashtags && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={hashtags} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hashtag" />
                <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="count" name="Usage Count" fill="#8884d8" />
                <Bar yAxisId="right" dataKey="engagement" name="Engagement" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Engagement Distribution"
          description="Distribution of posts by engagement level"
          isLoading={loading.engagementDist}
        >
          {engagementDist && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={engagementDist} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="engagement_level" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Number of Posts" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Engagement by Time of Day"
          description="When your audience is most active"
          isLoading={loading.timeEngagement}
        >
          {timeEngagement && (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={timeEngagement} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="posts"
                  name="Posts"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
                <Line yAxisId="right" type="monotone" dataKey="engagement" name="Engagement" stroke="#82ca9d" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Trend Analysis"
          description="Historical trends and forecasting"
          isLoading={loading.trends}
        >
          {trends && (
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={trends} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="value" name="Actual Value" stroke="#8884d8" fill="#8884d8" />
                <Area type="monotone" dataKey="trend" name="Trend" stroke="#82ca9d" fill="#82ca9d" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>
      </div>
    </div>
  )
}

