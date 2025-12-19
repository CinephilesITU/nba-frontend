"use client"

import { useState } from "react"
import { usePlayers, usePlayerSearch } from "@/lib/api/hooks"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Users, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function PlayersPage() {
  const [search, setSearch] = useState("")
  const { data: playersData, isLoading } = usePlayers({ per_page: 100 })
  const { data: searchData } = usePlayerSearch(search)

  const players = search.length >= 2 ? searchData?.data?.players : playersData?.data?.players || []

  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">NBA Players</h1>
        <p className="text-muted-foreground">
          Browse all {playersData?.results || 0} players in the league
        </p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search players by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded mb-4" />
                <div className="h-4 bg-muted rounded mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {players?.map((player) => (
            <Link key={player.playerID} href={`/player/${player.playerID}`}>
              <Card className="group transition-all hover:shadow-lg hover:scale-105">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-center">
                    {player.headshotUrl ? (
                      <div className="relative h-20 w-20">
                        <Image
                          src={player.headshotUrl}
                          alt={player.playerName}
                          fill
                          className="rounded-full object-cover transition-transform group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                        <Users className="h-10 w-10 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold">{player.playerName}</h3>
                    <p className="text-sm text-muted-foreground">{player.position}</p>
                    <Badge variant="outline" className="mt-2">Team #{player.teamID}</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
