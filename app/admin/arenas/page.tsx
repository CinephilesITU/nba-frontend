"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export default function AdminArenasPage() {
  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Manage Arenas</h1>
        <p className="text-muted-foreground">Create, edit, and delete NBA arenas</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Arenas Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Arenas management coming soon. This page will allow you to manage NBA arena information.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
