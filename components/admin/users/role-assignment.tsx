"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Info } from "lucide-react"

interface User {
  id: string
  fullname: string
  email: string
  roleId: string
}

interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
}

interface Permission {
  id: string
  name: string
  description: string
  module: string
}

interface RoleAssignmentDialogProps {
  user: User
  roles: Role[]
  permissions: Permission[]
  currentRoleId: string
  currentPermissions: string[]
  onAssign: (roleId: string, customPermissions: string[]) => void
  onRemoveRole?: (userId: string) => void
  onCancel: () => void
}

export function RoleAssignmentDialog({
  user,
  roles,
  permissions,
  currentRoleId,
  currentPermissions,
  onAssign,
  onCancel,
  onRemoveRole,
}: RoleAssignmentDialogProps) {
  const [selectedRoleId, setSelectedRoleId] = useState(currentRoleId)
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(currentPermissions)
  const [useCustomPermissions, setUseCustomPermissions] = useState(false)
  const [permissionsByModule, setPermissionsByModule] = useState<Record<string, Permission[]>>({})

  // Get the selected role
  const selectedRole = roles.find((role) => role.id === selectedRoleId)

  // Group permissions by module
  useEffect(() => {
    const grouped = permissions.reduce(
      (acc, permission) => {
        const moduleType = permission.module || "General"
        if (!acc[moduleType]) {
          acc[moduleType] = []
        }
        acc[moduleType].push(permission)
        return acc
      },
      {} as Record<string, Permission[]>,
    )
  
    setPermissionsByModule(grouped)
  }, [permissions])

  // Update selected permissions when role changes
  useEffect(() => {
    if (!useCustomPermissions && selectedRole) {
      setSelectedPermissions(selectedRole.permissions.map((p) => p.id))
    }
  }, [selectedRoleId, selectedRole, useCustomPermissions])

  const handleRoleChange = (roleId: string) => {
    setSelectedRoleId(roleId)
    setUseCustomPermissions(false)
  }

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    if (checked) {
      setSelectedPermissions([...selectedPermissions, permissionId])
    } else {
      setSelectedPermissions(selectedPermissions.filter((id) => id !== permissionId))
    }

    // If manually changing permissions, enable custom permissions mode
    if (!useCustomPermissions) {
      setUseCustomPermissions(true)
    }
  }

  // Update the handleSubmit function to match the controller endpoints
  const handleSubmit = () => {
    onAssign(selectedRoleId, useCustomPermissions ? selectedPermissions : [])
  }

  const modules = Object.keys(permissionsByModule).sort()

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Assign Role & Permissions
          </DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">
              Assigning role and permissions for: <span className="font-medium text-foreground">{user.fullname}</span>
            </p>
          </div>

          <Tabs defaultValue="role" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="role">Role Assignment</TabsTrigger>
              <TabsTrigger value="permissions">Custom Permissions</TabsTrigger>
            </TabsList>

            <TabsContent value="role" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="role">Select Role</Label>
                <Select value={selectedRoleId} onValueChange={handleRoleChange}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        {role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedRole && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{selectedRole.name}</CardTitle>
                    <CardDescription>{selectedRole.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      <p className="font-medium mb-2">This role includes the following permissions:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        {selectedRole.permissions.length > 0 ? (
                          selectedRole.permissions.map((permission) => <li key={permission.id}>{permission.name}</li>)
                        ) : (
                          <li className="text-muted-foreground">No specific permissions defined</li>
                        )}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}

              {selectedRole && (
                <div className="mt-4">
                  <Button
                    variant="outline"
                    className="text-destructive border-destructive hover:bg-destructive/10"
                    onClick={() => {
                      if (confirm("Are you sure you want to remove this role? A default role will be assigned.")) {
                        onCancel()
                        // Call the parent component's handler to remove the role
                        // This will be implemented in the parent component
                        onRemoveRole && onRemoveRole(user.id)
                      }
                    }}
                  >
                    Remove Current Role
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="permissions" className="space-y-4 pt-4">
              <div className="flex items-center space-x-2 mb-4">
                <Checkbox
                  id="useCustomPermissions"
                  checked={useCustomPermissions}
                  onCheckedChange={(checked) => setUseCustomPermissions(checked as boolean)}
                />
                <Label htmlFor="useCustomPermissions" className="font-medium">
                  Customize permissions for this user
                </Label>
              </div>

              <div className="rounded-md border p-4 bg-muted/50">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {useCustomPermissions
                      ? "Custom permissions will override the role's default permissions."
                      : "Enable custom permissions to select specific permissions for this user."}
                  </p>
                </div>

                {modules.map((module) => (
                  <div key={module} className="mb-6 last:mb-0">
                    <h3 className="font-medium mb-2 text-sm">{module}</h3>
                    <div className="space-y-2">
                      {permissionsByModule[module].map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={permission.id}
                            checked={selectedPermissions.includes(permission.id)}
                            onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                            disabled={!useCustomPermissions}
                          />
                          <Label
                            htmlFor={permission.id}
                            className={!useCustomPermissions ? "text-muted-foreground" : ""}
                          >
                            {permission.name}
                            {permission.description && (
                              <span className="block text-xs text-muted-foreground">{permission.description}</span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Assign {useCustomPermissions ? "Custom Permissions" : "Role"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

