"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, ArrowLeft } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ServiceType { id: string; name: string }

const API_BASE_URL = "https://server.networkpcb.com"

export default function ServiceTypes() {
  /* ---------------------------------------------------------------- */
  /* state                                                            */
  /* ---------------------------------------------------------------- */
  const [services, setServices] = useState<ServiceType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [serviceName, setServiceName] = useState("")
  const [editId, setEditId] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  /* ---------------------------------------------------------------- */
  /* helpers                                                          */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => { fetchServices() }, [])

  const fetchServices = async () => {
    try {
      setIsLoading(true)
      const res = await fetch(`${API_BASE_URL}/service`)
      if (!res.ok) throw new Error()
      const { data } = await res.json()
      setServices(data || [])
      setError(null)
    } catch {
      setError("Failed to fetch Service Types")
    } finally {
      setIsLoading(false)
    }
  }

  const saveService = async () => {
    const method = editId ? "PUT" : "POST"
    const url = editId
      ? `${API_BASE_URL}/service/${editId}`
      : `${API_BASE_URL}/service`
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: serviceName }),
      })
      if (!res.ok) throw new Error()
      toast.success(`Service ${editId ? "updated" : "created"} successfully`)
      setServiceName("")
      setEditId(null)
      setIsDialogOpen(false)
      fetchServices()
    } catch {
      toast.error("Failed to save Service")
    }
  }

  const handleEdit   = (s: ServiceType) => { setServiceName(s.name); setEditId(s.id); setIsDialogOpen(true) }
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this service?")) return
    try {
      const res = await fetch(`${API_BASE_URL}/service/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error()
      toast.success("Service deleted")
      fetchServices()
    } catch {
      toast.error("Failed to delete Service")
    }
  }

  const Header = (
    <div className="flex justify-between items-center flex-wrap gap-2 mb-4 sm:mb-6">
      <h1 className="text-lg font-bold sm:text-2xl">Service Types</h1>

      <div className="flex gap-2">
        <Button
          onClick={() => (window.location.href = "/admin/specification")}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New</span>
            </Button>
          </DialogTrigger>

          <DialogContent className="mx-4 sm:mx-0">
            <DialogHeader>
              <DialogTitle>{editId ? "Edit Service" : "Create Service"}</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="service-name" className="text-sm font-medium">
                  Service Name
                </Label>
                <Input
                  id="service-name"
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  placeholder="Enter service name"
                  className="mt-2 w-full"
                />
              </div>

              <Button
                onClick={saveService}
                className="w-full"
                disabled={!serviceName.trim()}
              >
                {editId ? "Update" : "Create"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )

  const ServiceCard = ({ s }: { s: ServiceType }) => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold truncate">{s.name}</CardTitle>
          </div>
          <div className="flex gap-1 ml-2">
            <Button variant="ghost" size="sm" onClick={() => handleEdit(s)} className="h-8 px-2 text-xs">
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDelete(s.id)}
              className="h-8 px-2 text-xs text-red-500 hover:text-red-700"
            >
              Delete
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )

  let Body: JSX.Element

  if (isLoading) {
    Body = <div className="px-4 py-6">Loading Service Types…</div>
  } else if (error) {
    Body = <div className="px-4 py-6 text-red-500">{error}</div>
  } else if (services.length === 0) {
    Body = (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">No services found.</p>
        </CardContent>
      </Card>
    )
  } else if (isMobile) {
    Body = (
      <div className="space-y-4">
        {services.map((s) => <ServiceCard key={s.id} s={s} />)}
      </div>
    )
  } else {
    Body = (
      <div className="overflow-x-auto">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Name</TableHead>
              <TableHead className="w-[150px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="text-xs" onClick={() => handleEdit(s)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs" onClick={() => handleDelete(s.id)}>
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  return (
    <div className="px-4 py-4 sm:py-6 lg:py-10">
      {Header}
      {Body}
    </div>
  )
}

