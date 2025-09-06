// import { LinkGenerator } from "@/components/admin/linkgenerate/link-generator"
// import { LinkPreview } from "@/components/admin/linkgenerate/link-preview"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// export default function GeneratePage() {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold tracking-tight">Generate Links</h1>
//         <p className="text-muted-foreground">
//           Create secure, shareable links for your clients with custom expiration dates
//         </p>
//       </div>

//       <Tabs defaultValue="generate" className="w-full">
//         <TabsList className="grid w-full grid-cols-2">
//           <TabsTrigger value="generate">Generate Link</TabsTrigger>
//           <TabsTrigger value="preview">Link Preview</TabsTrigger>
//         </TabsList>
//         <TabsContent value="generate">
//           <LinkGenerator />
//         </TabsContent>
//         <TabsContent value="preview">
//           <LinkPreview />
//         </TabsContent>
//       </Tabs>
//     </div>
//   )
// }







"use client"

import { LinkGenerator } from "@/components/admin/linkgenerate/link-generator"

export default function GenerateLinksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Generate Secure Links</h1>
        <p className="text-muted-foreground">
          Create secure, shareable links for your clients with custom expiration dates
        </p>
      </div>

      <LinkGenerator />
    </div>
  )
}
