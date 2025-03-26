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
  ScatterChart,
  Scatter,
  ZAxis,
  Treemap,
} from "recharts"

interface WordFrequency {
  word: string
  frequency: number
}

interface NGramFrequency {
  ngram: string
  frequency: number
}

interface TFIDFKeyword {
  keyword: string
  score: number
}

interface TextSimilarity {
  post_id1: string
  post_id2: string
  similarity_score: number
}

export default function AnalysisPage() {
  const [wordFrequency, setWordFrequency] = useState<WordFrequency[] | null>(null)
  const [ngramFrequency, setNgramFrequency] = useState<NGramFrequency[] | null>(null)
  const [tfidfKeywords, setTfidfKeywords] = useState<TFIDFKeyword[] | null>(null)
  const [textSimilarity, setTextSimilarity] = useState<TextSimilarity[] | null>(null)
  const [loading, setLoading] = useState({
    wordFrequency: true,
    ngramFrequency: true,
    tfidfKeywords: true,
    textSimilarity: true,
  })

  useEffect(() => {
    const fetchWordFrequency = async () => {
      try {
        const data = await fetchData<WordFrequency[]>("word_frequency")
        const formattedData = data
          .sort((a, b) => b.frequency - a.frequency)
          .slice(0, 20) // Take top 20 words
        setWordFrequency(formattedData)
      } catch (error) {
        console.error("Error fetching word frequency:", error)
      } finally {
        setLoading((prev) => ({ ...prev, wordFrequency: false }))
      }
    }

    const fetchNgramFrequency = async () => {
      try {
        const data = await fetchData<NGramFrequency[]>("ngram_frequency")
        const formattedData = data
          .sort((a, b) => b.frequency - a.frequency)
          .slice(0, 15) // Take top 15 n-grams
        setNgramFrequency(formattedData)
      } catch (error) {
        console.error("Error fetching n-gram frequency:", error)
      } finally {
        setLoading((prev) => ({ ...prev, ngramFrequency: false }))
      }
    }

    const fetchTfidfKeywords = async () => {
      try {
        const data = await fetchData<TFIDFKeyword[]>("tfidf_keywords")
        const formattedData = data.slice(0, 20) // Top 20 keywords
        setTfidfKeywords(formattedData)
      } catch (error) {
        console.error("Error fetching TF-IDF keywords:", error)
      } finally {
        setLoading((prev) => ({ ...prev, tfidfKeywords: false }))
      }
    }

    const fetchTextSimilarity = async () => {
      try {
        const data = await fetchData<TextSimilarity[]>("text_similarity")
        setTextSimilarity(data.slice(0, 50))
      } catch (error) {
        console.error("Error fetching text similarity:", error)
      } finally {
        setLoading((prev) => ({ ...prev, textSimilarity: false }))
      }
    }

    fetchWordFrequency()
    fetchNgramFrequency()
    fetchTfidfKeywords()
    fetchTextSimilarity()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Text Analysis</h1>
      <p className="text-muted-foreground">Detailed analysis of text content in your social media posts</p>

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardCard
          title="Word Frequency"
          description="Most common words in your posts"
          isLoading={loading.wordFrequency}
        >
          {wordFrequency && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={wordFrequency} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="word" />
                <Tooltip />
                <Legend />
                <Bar dataKey="frequency" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="N-Gram Frequency"
          description="Most common phrases in your posts"
          isLoading={loading.ngramFrequency}
        >
          {ngramFrequency && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={ngramFrequency} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="ngram" width={100} />
                <Tooltip />
                <Legend />
                <Bar dataKey="frequency" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="TF-IDF Keywords"
          description="Important keywords based on TF-IDF analysis"
          isLoading={loading.tfidfKeywords}
        >
          {tfidfKeywords && (
            <ResponsiveContainer width="100%" height={400}>
              <Treemap
                data={tfidfKeywords.map((item) => ({
                  name: item.keyword,
                  size: item.score,
                }))}
                dataKey="size"
                nameKey="name"
                ratio={4 / 3}
                stroke="#fff"
                fill="#8884d8"
              >
                <Tooltip formatter={(value, name) => [`Score: ${value.toFixed(4)}`, name]} />
              </Treemap>
            </ResponsiveContainer>
          )}
        </DashboardCard>

        <DashboardCard
          title="Text Similarity"
          description="Similarity between posts"
          isLoading={loading.textSimilarity}
        >
          {textSimilarity && (
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid />
                <XAxis type="number" dataKey="post_id1" name="Post ID 1" />
                <YAxis type="number" dataKey="post_id2" name="Post ID 2" />
                <ZAxis type="number" dataKey="similarity_score" range={[0, 500]} name="Similarity" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Legend />
                <Scatter name="Similarity" data={textSimilarity} fill="#8884d8" />
              </ScatterChart>
            </ResponsiveContainer>
          )}
        </DashboardCard>
      </div>
    </div>
  )
}
