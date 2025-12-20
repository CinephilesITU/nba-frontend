"use client"

import { useState } from "react"
import { usePlayers, usePlayerSearch, useTeams } from "@/lib/api/hooks"
import type { Player } from "@/lib/api/types"
import { playersApi } from "@/lib/api/api-client"
import { mutate as globalMutate } from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { User, Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

export default function AdminPlayersPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const { data: playersData, mutate, isLoading } = usePlayers({ page, per_page: 24 })
  const { data: searchData, isLoading: searchLoading } = usePlayerSearch(search, { revalidateOnFocus: false })
  const { data: teamsData } = useTeams({ per_page: 100 })
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState<any>(null)
  const [deletingPlayer, setDeletingPlayer] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isSearching = search.length >= 2
  const players: Player[] = isSearching
    ? (Array.isArray(searchData?.data) ? searchData.data : [])
    : (playersData?.data?.players || [])
  const totalResults = isSearching ? (searchData?.results || 0) : (playersData?.pagination?.total_items || 0)
  const totalPages = isSearching ? 1 : (playersData?.pagination?.total_pages || 1)
  const teams = teamsData?.data?.teams || []

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const data = {
      playerName: formData.get('playerName') as string,
      teamID: parseInt(formData.get('teamID') as string),
      position: formData.get('position') as string,
      headshotUrl: formData.get('headshotUrl') as string || undefined,
    }
    try {
      await playersApi.create(data)
      toast.success('Player created successfully')
      setIsCreateOpen(false)
      mutate()
      e.currentTarget.reset()
    } catch (error: any) {
      toast.error(error.message || 'Failed to create player')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingPlayer) return
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const data = {
      playerName: formData.get('playerName') as string,
      teamID: parseInt(formData.get('teamID') as string),
      position: formData.get('position') as string,
      headshotUrl: formData.get('headshotUrl') as string || undefined,
    }
    try {
      await playersApi.update(editingPlayer.playerID, data)
      toast.success('Player updated successfully')
      setEditingPlayer(null)
      // Invalidate both the players list and individual player cache
      mutate()
      // Clear cache for this specific player (works for player detail pages)
      globalMutate((key) => Array.isArray(key) && key[0] === 'player' && key[1] === editingPlayer.playerID)
    } catch (error: any) {
      toast.error(error.message || 'Failed to update player')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingPlayer) return
    setIsSubmitting(true)
    try {
      await playersApi.delete(deletingPlayer.playerID)
      toast.success('Player deleted successfully')
      setDeletingPlayer(null)
      mutate()
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete player')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manage Players</h1>
          <p className="text-muted-foreground">
            {totalResults} players total
          </p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Player
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Create New Player</DialogTitle>
                <DialogDescription>Add a new player to the database</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="playerName">Player Name *</Label>
                  <Input id="playerName" name="playerName" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teamID">Team *</Label>
                  <Select name="teamID" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.teamID} value={team.teamID.toString()}>
                          {team.teamName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Position *</Label>
                  <Select name="position" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Guard">Guard</SelectItem>
                      <SelectItem value="Forward">Forward</SelectItem>
                      <SelectItem value="Center">Center</SelectItem>
                      <SelectItem value="Guard-Forward">Guard-Forward</SelectItem>
                      <SelectItem value="Forward-Guard">Forward-Guard</SelectItem>
                      <SelectItem value="Forward-Center">Forward-Center</SelectItem>
                      <SelectItem value="Center-Forward">Center-Forward</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="headshotUrl">Headshot URL</Label>
                  <Input id="headshotUrl" name="headshotUrl" type="url" placeholder="https://..." />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Player'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search players by name (min 2 characters)..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="pl-9"
          />
        </div>
        {isSearching && (
          <p className="mt-2 text-sm text-muted-foreground">
            {searchLoading ? "Searching..." : `Found ${players.length} player${players.length !== 1 ? 's' : ''}`}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((player) => (
          <Card key={player.playerID}>
            <CardContent className="p-6">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {player.headshotUrl ? (
                    <div className="relative h-12 w-12">
                      <Image src={player.headshotUrl} alt={player.playerName} fill className="rounded-full object-cover" />
                    </div>
                  ) : (
                    <User className="h-12 w-12 text-muted-foreground" />
                  )}
                  <div>
                    <h3 className="font-semibold">{player.playerName}</h3>
                    <Badge variant="outline">{player.position}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setEditingPlayer(player)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:bg-red-50"
                  onClick={() => setDeletingPlayer(player)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {!isSearching && totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <div className="flex items-center gap-1">
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (page <= 3) {
                pageNum = i + 1
              } else if (page >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = page - 2 + i
              }
              return (
                <Button
                  key={i}
                  variant={page === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPage(pageNum)}
                  className="min-w-[2.5rem]"
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editingPlayer} onOpenChange={(open) => !open && setEditingPlayer(null)}>
        <DialogContent>
          <form onSubmit={handleUpdate}>
            <DialogHeader>
              <DialogTitle>Edit Player</DialogTitle>
              <DialogDescription>Update player information</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-playerName">Player Name *</Label>
                <Input id="edit-playerName" name="playerName" defaultValue={editingPlayer?.playerName} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-teamID">Team *</Label>
                <Select name="teamID" defaultValue={editingPlayer?.teamID?.toString()} required>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map((team) => (
                      <SelectItem key={team.teamID} value={team.teamID.toString()}>
                        {team.teamName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-position">Position *</Label>
                <Select name="position" defaultValue={editingPlayer?.position} required>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guard">Guard</SelectItem>
                    <SelectItem value="Forward">Forward</SelectItem>
                    <SelectItem value="Center">Center</SelectItem>
                    <SelectItem value="Guard-Forward">Guard-Forward</SelectItem>
                    <SelectItem value="Forward-Guard">Forward-Guard</SelectItem>
                    <SelectItem value="Forward-Center">Forward-Center</SelectItem>
                    <SelectItem value="Center-Forward">Center-Forward</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-headshotUrl">Headshot URL</Label>
                <Input id="edit-headshotUrl" name="headshotUrl" type="url" defaultValue={editingPlayer?.headshotUrl} />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update Player'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingPlayer} onOpenChange={(open) => !open && setDeletingPlayer(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {deletingPlayer?.playerName}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={isSubmitting} className="bg-red-600 hover:bg-red-700">
              {isSubmitting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
