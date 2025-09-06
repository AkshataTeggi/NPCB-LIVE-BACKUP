"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function LinkPreview() {
  const [selectedForm, setSelectedForm] = useState("Full Turnkey")

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Link Preview</CardTitle>
        <CardDescription>Preview how the form will appear to your clients</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedForm} onValueChange={setSelectedForm} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
            <TabsTrigger value="Full Turnkey">Full Turnkey</TabsTrigger>
            <TabsTrigger value="Fabrication">Fabrication</TabsTrigger>
            <TabsTrigger value="Assembly">Assembly</TabsTrigger>
            <TabsTrigger value="Testing">Testing</TabsTrigger>
            <TabsTrigger value="Design Only">Design Only</TabsTrigger>
          </TabsList>

          <TabsContent value="Full Turnkey" className="mt-6">
            <PreviewContent type="Full Turnkey" />
          </TabsContent>
          <TabsContent value="Fabrication" className="mt-6">
            <PreviewContent type="Fabrication" />
          </TabsContent>
          <TabsContent value="Assembly" className="mt-6">
            <PreviewContent type="Assembly" />
          </TabsContent>
          <TabsContent value="Testing" className="mt-6">
            <PreviewContent type="Testing" />
          </TabsContent>
          <TabsContent value="Design Only" className="mt-6">
            <PreviewContent type="Design Only" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function PreviewContent({ type }: { type: string }) {
  return (
    <div className="border rounded-lg p-6 bg-muted/30">
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold">{type} Request Form</h2>
          <p className="text-sm text-muted-foreground">
            Please fill out the form below to submit your request for {type.toLowerCase()} services.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="font-medium">Client Information</div>
            <div className="h-10 bg-muted rounded"></div>
          </div>

          <div className="space-y-2">
            <div className="font-medium">Project Details</div>
            <div className="h-20 bg-muted rounded"></div>
          </div>

          {type === "Full Turnkey" && (
            <div className="space-y-2">
              <div className="font-medium">Manufacturing Requirements</div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          )}

          {(type === "Fabrication" || type === "Full Turnkey") && (
            <div className="space-y-2">
              <div className="font-medium">Fabrication Specifications</div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          )}

          {(type === "Assembly" || type === "Full Turnkey") && (
            <div className="space-y-2">
              <div className="font-medium">Assembly Instructions</div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          )}

          {(type === "Testing" || type === "Full Turnkey") && (
            <div className="space-y-2">
              <div className="font-medium">Testing Procedures</div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          )}

          {type === "Design Only" && (
            <div className="space-y-2">
              <div className="font-medium">Design Requirements</div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          )}

          <div className="space-y-2">
            <div className="font-medium">Additional Notes</div>
            <div className="h-20 bg-muted rounded"></div>
          </div>

          <div className="h-10 bg-muted rounded w-full md:w-40 md:ml-auto"></div>
        </div>
      </div>
    </div>
  )
}
