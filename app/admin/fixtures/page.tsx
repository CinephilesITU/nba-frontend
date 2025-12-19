"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"

export default function AdminFixturesPage() {
  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Manage Fixtures</h1>
        <p className="text-muted-foreground">Create, edit, and delete NBA fixtures</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Fixtures Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Fixtures management coming soon. This page will allow you to manage NBA game schedules.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
