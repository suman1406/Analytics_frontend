import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loading } from "@/components/loading"

interface DashboardCardProps {
  title: string
  description?: string
  isLoading?: boolean
  children: React.ReactNode
}

export function DashboardCard({ title, description, isLoading = false, children }: DashboardCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{isLoading ? <Loading /> : children}</CardContent>
    </Card>
  )
}

