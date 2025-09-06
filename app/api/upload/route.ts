import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = "https://server.networkpcb.com/upload"

export async function POST(request: NextRequest) {
  try {
    // Get the form data from the request
    const formData = await request.formData()

    console.log("Proxying upload request to backend")

    // Forward the request to the backend
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      body: formData,
      // Don't set Content-Type - it will be set automatically with boundary
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Backend error (${response.status}):`, errorText)

      return NextResponse.json({ error: `Upload failed with status ${response.status}` }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Proxy error:", error)
    return NextResponse.json({ error: "Upload proxy failed" }, { status: 500 })
  }
}
