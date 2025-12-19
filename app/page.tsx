"use client"

import { useLeaders, useTeams } from "@/lib/api/hooks"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, TrendingUp, Users, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const { data: pointsLeaders } = useLeaders({ category: 'PTS', season: 'REGULAR', limit: 5 })
  const { data: assistsLeaders } = useLeaders({ category: 'AST', season: 'REGULAR', limit: 5 })
  const { data: reboundsLeaders } = useLeaders({ category: 'REB', season: 'REGULAR', limit: 5 })
  const { data: teams } = useTeams({ per_page: 30 })

  // Note: Backend doesn't have a standings endpoint, so we just show teams by conference
  // To get actual rankings, we'd need to fetch individual team stats which is expensive
  const allTeams = teams?.data?.teams || []
  const eastStandings = allTeams.filter(t => t.conference === 'East').slice(0, 5)
  const westStandings = allTeams.filter(t => t.conference === 'West').slice(0, 5)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full border-b bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 py-20 text-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">
              NBA Stats Hub
            </h1>
            <p className="mb-8 text-xl text-blue-100">
              Complete NBA statistics, player analytics, team standings, and live game schedules
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/teams">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Trophy className="h-5 w-5" />
                  Browse Teams
                </Button>
              </Link>
              <Link href="/players">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 text-white hover:bg-white/20">
                  <Users className="h-5 w-5" />
                  View Players
                </Button>
              </Link>
              <Link href="/stats">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 text-white hover:bg-white/20">
                  <TrendingUp className="h-5 w-5" />
                  League Leaders
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* League Leaders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    League Leaders
                  </CardTitle>
                  <CardDescription>Top performers this season</CardDescription>
                </div>
                <Link href="/stats">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="points">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="points">Points</TabsTrigger>
                  <TabsTrigger value="assists">Assists</TabsTrigger>
                  <TabsTrigger value="rebounds">Rebounds</TabsTrigger>
                </TabsList>
                <TabsContent value="points" className="space-y-3">
                  {(pointsLeaders?.data || []).map((leader, index) => (
                    <Link key={leader.playerID} href={`/player/${leader.playerID}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{leader.playerName}</p>
                            <p className="text-sm text-muted-foreground">{leader.teamAbbreviation} • {leader.position}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{leader.value?.toFixed(1)}</p>
                          <p className="text-xs text-muted-foreground">PPG</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
                <TabsContent value="assists" className="space-y-3">
                  {(assistsLeaders?.data || []).map((leader, index) => (
                    <Link key={leader.playerID} href={`/player/${leader.playerID}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{leader.playerName}</p>
                            <p className="text-sm text-muted-foreground">{leader.teamAbbreviation} • {leader.position}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{leader.value?.toFixed(1)}</p>
                          <p className="text-xs text-muted-foreground">APG</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
                <TabsContent value="rebounds" className="space-y-3">
                  {(reboundsLeaders?.data || []).map((leader, index) => (
                    <Link key={leader.playerID} href={`/player/${leader.playerID}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{leader.playerName}</p>
                            <p className="text-sm text-muted-foreground">{leader.teamAbbreviation} • {leader.position}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{leader.value?.toFixed(1)}</p>
                          <p className="text-xs text-muted-foreground">RPG</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Standings */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    Standings
                  </CardTitle>
                  <CardDescription>Conference rankings</CardDescription>
                </div>
                <Link href="/standings">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="east">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="east">Eastern</TabsTrigger>
                  <TabsTrigger value="west">Western</TabsTrigger>
                </TabsList>
                <TabsContent value="east" className="space-y-2">
                  {eastStandings.map((team, index) => (
                    <Link key={team.teamID} href={`/team/${team.teamID}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex items-center gap-2">
                            {team.logoUrl && (
                              <div className="relative h-8 w-8">
                                <Image src={team.logoUrl} alt={team.teamName} fill className="object-contain" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium">{team.teamName}</p>
                              <p className="text-xs text-muted-foreground">{team.teamAbbreviation}</p>
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline">{team.conference}</Badge>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
                <TabsContent value="west" className="space-y-2">
                  {westStandings.map((team, index) => (
                    <Link key={team.teamID} href={`/team/${team.teamID}`}>
                      <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex items-center gap-2">
                            {team.logoUrl && (
                              <div className="relative h-8 w-8">
                                <Image src={team.logoUrl} alt={team.teamName} fill className="object-contain" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium">{team.teamName}</p>
                              <p className="text-xs text-muted-foreground">{team.teamAbbreviation}</p>
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline">{team.conference}</Badge>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Teams</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teams?.results || 0}</div>
              <p className="text-xs text-muted-foreground">Active in the league</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Season Type</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Regular</div>
              <p className="text-xs text-muted-foreground">2023-24 Season</p>
            </CardContent>
          </Card>
          <Link href="/stats" className="block">
            <Card className="transition-colors hover:bg-muted">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">Leaders</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">View Stats</div>
                <p className="text-xs text-muted-foreground">Browse all categories</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/schedule" className="block">
            <Card className="transition-colors hover:bg-muted">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">Schedule</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">View Games</div>
                <p className="text-xs text-muted-foreground">Full match calendar</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
