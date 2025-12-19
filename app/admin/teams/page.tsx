"use client"

import { useState } from "react"
import { useTeams } from "@/lib/api/hooks"
import { teamsApi } from "@/lib/api/api-client"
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
import { Shield, Plus, Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

export default function AdminTeamsPage() {
  const { data: teamsData, mutate } = useTeams({ per_page: 100 })
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<any>(null)
  const [deletingTeam, setDeletingTeam] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const teams = teamsData?.data?.teams || []

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      teamID: parseInt(formData.get('teamID') as string),
      teamName: formData.get('teamName') as string,
      teamAbbreviation: formData.get('teamAbbreviation') as string,
      conference: formData.get('conference') as string,
      logoUrl: formData.get('logoUrl') as string,
    }

    try {
      await teamsApi.create(data)
      toast.success('Team created successfully')
      setIsCreateOpen(false)
      mutate()
    } catch (error: any) {
      toast.error(error.message || 'Failed to create team')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingTeam) return
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      teamName: formData.get('teamName') as string,
      teamAbbreviation: formData.get('teamAbbreviation') as string,
      conference: formData.get('conference') as string,
      logoUrl: formData.get('logoUrl') as string,
    }

    try {
      await teamsApi.update(editingTeam.teamID, data)
      toast.success('Team updated successfully')
      setEditingTeam(null)
      mutate()
    } catch (error: any) {
      toast.error(error.message || 'Failed to update team')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingTeam) return
    setIsSubmitting(true)

    try {
      await teamsApi.delete(deletingTeam.teamID)
      toast.success('Team deleted successfully')
      setDeletingTeam(null)
      mutate()
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete team')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight">Manage Teams</h1>
          <p className="text-muted-foreground">
            Create, edit, and delete NBA teams
          </p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Team
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Create New Team</DialogTitle>
                <DialogDescription>
                  Add a new NBA team to the database
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="teamID">Team ID</Label>
                  <Input id="teamID" name="teamID" type="number" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teamName">Team Name</Label>
                  <Input id="teamName" name="teamName" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teamAbbreviation">Abbreviation</Label>
                  <Input id="teamAbbreviation" name="teamAbbreviation" maxLength={3} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="conference">Conference</Label>
                  <Select name="conference" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select conference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="East">Eastern</SelectItem>
                      <SelectItem value="West">Western</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="logoUrl">Logo URL</Label>
                  <Input id="logoUrl" name="logoUrl" type="url" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Team'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <Card key={team.teamID}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {team.logoUrl ? (
                    <div className="relative h-12 w-12">
                      <Image src={team.logoUrl} alt={team.teamName} fill className="object-contain" />
                    </div>
                  ) : (
                    <Shield className="h-12 w-12 text-muted-foreground" />
                  )}
                  <div>
                    <CardTitle className="text-lg">{team.teamName}</CardTitle>
                    <CardDescription>{team.teamAbbreviation}</CardDescription>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingTeam(team)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletingTeam(team)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Badge>{team.conference} Conference</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingTeam} onOpenChange={() => setEditingTeam(null)}>
        <DialogContent>
          <form onSubmit={handleUpdate}>
            <DialogHeader>
              <DialogTitle>Edit Team</DialogTitle>
              <DialogDescription>
                Update team information
              </DialogDescription>
            </DialogHeader>
            {editingTeam && (
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-teamName">Team Name</Label>
                  <Input
                    id="edit-teamName"
                    name="teamName"
                    defaultValue={editingTeam.teamName}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-teamAbbreviation">Abbreviation</Label>
                  <Input
                    id="edit-teamAbbreviation"
                    name="teamAbbreviation"
                    defaultValue={editingTeam.teamAbbreviation}
                    maxLength={3}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-conference">Conference</Label>
                  <Select name="conference" defaultValue={editingTeam.conference}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="East">Eastern</SelectItem>
                      <SelectItem value="West">Western</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-logoUrl">Logo URL</Label>
                  <Input
                    id="edit-logoUrl"
                    name="logoUrl"
                    type="url"
                    defaultValue={editingTeam.logoUrl}
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update Team'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={!!deletingTeam} onOpenChange={() => setDeletingTeam(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {deletingTeam?.teamName} and all associated data.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isSubmitting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isSubmitting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
