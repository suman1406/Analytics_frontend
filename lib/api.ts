// Generate unique author names, trends, keywords, and phrases
const uniqueAuthors = [
  "Kohli",
  "Modi",
  "Samsung",
  "Elon",
  "Bezos",
  "Gates",
  "Musk",
  "Cook",
  "Zuckerberg",
  "Nadella",
];
const uniqueTrends = [
  "#KohliCentury",
  "#ModiSpeech",
  "#SamsungLaunch",
  "#ElonMars",
  "#BezosSpace",
  "#GatesFoundation",
  "#MuskTesla",
  "#CookApple",
  "#ZuckerbergMeta",
  "#NadellaAI",
];
const uniqueKeywords = [
  "innovation",
  "leadership",
  "technology",
  "sports",
  "economy",
  "healthcare",
  "space",
  "AI",
  "sustainability",
  "education",
];
const uniquePhrases = [
  "game changer",
  "visionary leader",
  "cutting-edge tech",
  "record-breaking",
  "economic growth",
  "health revolution",
  "space exploration",
  "AI breakthrough",
  "green energy",
  "future of education",
];
// Mock data for different endpoints
const mockData: Record<string, any> = {
  // Dashboard data
  summary: {
    total_posts: 1250,
    total_engagement: 45680,
    average_engagement: 36.5,
    time_period: "Last 30 days",
  },
  sentiment_summary: {
    positive: 650,
    neutral: 450,
    negative: 150,
  },
  combined_engagement_stats: {
    likes: 32500,
    comments: 8750,
    shares: 4430,
    total: 45680,
  },
  combined_hourly_summary: Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    posts: Math.floor(Math.random() * 100) + 10,
    engagement: Math.floor(Math.random() * 1000) + 100,
  })),

  // Analysis data
  word_frequency: uniqueKeywords.map((word) => ({
    word,
    frequency: Math.floor(Math.random() * 150) + 20,
  })),
  ngram_frequency: uniquePhrases.map((ngram) => ({
    ngram,
    frequency: Math.floor(Math.random() * 80) + 5,
  })),
  tfidf_keywords: uniqueKeywords.map((keyword) => ({
    keyword,
    score: Math.random() * 0.6 + 0.1,
  })),
  text_similarity: Array.from({ length: 50 }, (_, i) => ({
    post_id1: `${Math.floor(Math.random() * 200) + 1}`,
    post_id2: `${Math.floor(Math.random() * 200) + 1}`,
    similarity_score: Math.random() * 0.95 + 0.05,
  })),

  // Demographics data
  demographics_summary: {
    age_groups: {
      "18-24": Math.floor(Math.random() * 500),
      "25-34": Math.floor(Math.random() * 700),
      "35-44": Math.floor(Math.random() * 600),
      "45-54": Math.floor(Math.random() * 400),
      "55+": Math.floor(Math.random() * 200),
    },
    gender: {
      Male: Math.floor(Math.random() * 1000),
      Female: Math.floor(Math.random() * 900),
      Other: Math.floor(Math.random() * 100),
    },
    locations: {
      "United States": Math.floor(Math.random() * 600),
      "United Kingdom": Math.floor(Math.random() * 300),
      Canada: Math.floor(Math.random() * 250),
      Australia: Math.floor(Math.random() * 200),
      Germany: Math.floor(Math.random() * 180),
      Other: Math.floor(Math.random() * 150),
    },
  },
  platform_comparison: [
    {
      platform: "Facebook",
      posts: Math.floor(Math.random() * 600),
      engagement: Math.floor(Math.random() * 20000),
      sentiment_score: Math.random().toFixed(2),
    },
    {
      platform: "Twitter",
      posts: Math.floor(Math.random() * 500),
      engagement: Math.floor(Math.random() * 18000),
      sentiment_score: Math.random().toFixed(2),
    },
    {
      platform: "Instagram",
      posts: Math.floor(Math.random() * 400),
      engagement: Math.floor(Math.random() * 22000),
      sentiment_score: Math.random().toFixed(2),
    },
    {
      platform: "LinkedIn",
      posts: Math.floor(Math.random() * 300),
      engagement: Math.floor(Math.random() * 10000),
      sentiment_score: Math.random().toFixed(2),
    },
  ],
  author_comparison: Array.from({ length: 10 }, (_, i) => ({
    author_id: ["mrBeast", "Le Min-Ho", "mkbhd", "Tseries", "Cocomelon"][i % 5],
    posts: Math.floor(Math.random() * 50) + 10,
    engagement: Math.floor(Math.random() * 5000) + 500,
    sentiment_score: Math.random() * 0.8 + 0.2,
  })),

  // Trends data
  trending_hashtags: uniqueTrends.map((hashtag) => ({
    hashtag,
    count: Math.floor(Math.random() * 300) + 50,
    engagement: Math.floor(Math.random() * 3000) + 500,
  })),
  engagement_by_time_of_day: Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    engagement: Math.floor(Math.random() * 1500) + 200,
    posts: Math.floor(Math.random() * 100) + 5,
  })),
  trend_analysis: Array.from({ length: 30 }, (_, i) => ({
    date: `2024-${Math.floor(i / 30) + 1}-${(i % 30) + 1}`,
    value: Math.floor(Math.random() * 2000) + 500,
    trend: Math.floor(Math.random() * 2500) + 400,
  })),
  engagement_distribution: [
    { engagement_level: "Very Low", count: 320 },
    { engagement_level: "Low", count: 450 },
    { engagement_level: "Medium", count: 280 },
    { engagement_level: "High", count: 150 },
    { engagement_level: "Very High", count: 50 },
  ],

  // Advanced data
  outlier_detection: [
    ...Array.from({ length: 40 }, (_, i) => ({
      post_id: `post${i + 1}`,
      engagement: Math.floor(Math.random() * 100) + 10,
      sentiment: Math.random() * 0.8 + 0.1,
      is_outlier: false,
    })),
    ...Array.from({ length: 5 }, (_, i) => ({
      post_id: `outlier${i + 1}`,
      engagement: Math.floor(Math.random() * 300) + 200,
      sentiment: Math.random() * 0.3 + 0.7,
      is_outlier: true,
    })),
  ],
  feature_importance: [
    { feature: "Post Length", importance: Math.random().toFixed(2) },
    { feature: "Image Count", importance: Math.random().toFixed(2) },
    { feature: "Hashtag Count", importance: Math.random().toFixed(2) },
    { feature: "Post Time", importance: Math.random().toFixed(2) },
    { feature: "User Following", importance: Math.random().toFixed(2) },
  ],
  trend_forecasting: Array.from({ length: 60 }, (_, i) => {
    const base = 1200 + i * 15 + Math.sin(i / 10) * 250;
    return {
      date: `2024-${Math.floor(i / 30) + 1}-${(i % 30) + 1}`,
      actual: i < 45 ? Math.floor(base + Math.random() * 100) : null,
      forecast: i >= 30 ? Math.floor(base + Math.random() * 200 - 100) : null,
      upper_bound: i >= 30 ? Math.floor(base + 300) : null,
      lower_bound: i >= 30 ? Math.floor(base - 300) : null,
    };
  }),
};

type FetchOptions = {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
};

export async function fetchData<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  // Return mock data after a short delay to simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      if (mockData[endpoint]) {
        resolve(mockData[endpoint] as T);
      } else {
        // Default mock data if specific endpoint not found
        console.warn(`No mock data found for endpoint: ${endpoint}`);
        resolve([] as unknown as T);
      }
    }, Math.random() * 800 + 200); // Random delay between 200-1000ms
  });
}
