// export const handleOpenPDF = () => {
//   const pdfUrl = "/download/broucher.pdf"
//   window.open(pdfUrl, "_blank")
// }














"use client"

export const handleOpenPDF = async () => {
  try {
    const pdfUrl = "/download/brochure.pdf"

    // Check if we're on mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

    if (isMobile) {
      // Force download on mobile by fetching the file and creating blob
      const response = await fetch(pdfUrl)
      const blob = await response.blob()

      // Create blob URL and download
      const blobUrl = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = blobUrl
      link.download = "NPCB_Brochure.pdf"
      link.style.display = "none"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Clean up blob URL
      window.URL.revokeObjectURL(blobUrl)
    } else {
      // For desktop: open in new tab
      window.open(pdfUrl, "_blank", "noopener,noreferrer")
    }
  } catch (error) {
    console.error("Error downloading PDF:", error)
    alert("Unable to download brochure. Please try again.")
  }
}

