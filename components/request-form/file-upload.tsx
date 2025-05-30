// "use client"

// import type React from "react"
// import { useState, useCallback } from "react"
// import { Upload, X, CheckCircle, AlertCircle } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { useDropzone } from "react-dropzone"

// const API_BASE_URL = "https://server.networkpcb.com" 

// interface FileUploadProps {
//   selectedFiles: File[]
//   setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>
//   onFilesUploaded: (uploadedFiles: { id: string }[]) => void
//   isUploading: boolean
//   setIsUploading: React.Dispatch<React.SetStateAction<boolean>>
//   uploadProgress: number
//   setUploadProgress: React.Dispatch<React.SetStateAction<number>>
//   fileUploadError: string | null
//   setFileUploadError: React.Dispatch<React.SetStateAction<string | null>>
//   userFriendlyError: string | null
//   setUserFriendlyError: React.Dispatch<React.SetStateAction<string | null>>
// }

// interface UploadingFile {
//   file: File
//   id: string
//   progress: number
//   status: "pending" | "uploading" | "completed" | "error"
//   error?: string
//   uploadedBytes: number
// }

// export default function FileUpload({
//   selectedFiles,
//   setSelectedFiles,
//   onFilesUploaded,
//   isUploading,
//   setIsUploading,
//   uploadProgress,
//   setUploadProgress,
//   fileUploadError,
//   setFileUploadError,
//   userFriendlyError,
//   setUserFriendlyError,
// }: FileUploadProps) {
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([])

//   const acceptedFileTypes = {
//     // Archives
//     "application/zip": [".zip"],
//     "application/x-rar-compressed": [".rar"],
//     "application/gzip": [".tgz", ".tar.gz"],
//     "application/x-7z-compressed": [".7z"],
//     // Documents
//     "application/pdf": [".pdf"],
//     "application/msword": [".doc"],
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
//     "application/vnd.ms-excel": [".xls"],
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
//     "text/csv": [".csv"],
//     "text/plain": [".txt"],
//     // Images
//     "image/jpeg": [".jpg", ".jpeg"],
//     "image/png": [".png"],
//     "image/svg+xml": [".svg"],
//     "image/bmp": [".bmp"],
//     "image/gif": [".gif"],
//     // CAD/PCB files (these will be treated as application/octet-stream)
//     "application/octet-stream": [
//       ".sch",
//       ".schdoc",
//       ".brd",
//       ".pcb",
//       ".pcbdoc",
//       ".dsn",
//       ".prjpcb",
//       ".dxf",
//       ".dwg",
//       ".step",
//       ".stp",
//       ".iges",
//       ".igs",
//       ".gbr",
//       ".ger",
//       ".gbl",
//       ".gtl",
//       ".gbs",
//       ".gts",
//       ".gbo",
//       ".gto",
//       ".gm1",
//       ".gko",
//       ".drl",
//       ".xln",
//       ".ncl",
//       ".nsv",
//       ".pos",
//       ".bom",
//       ".fab",
//       ".asm",
//       ".xmlz",
//       ".sim",
//       ".net",
//       ".specctra",
//       ".cam",
//       ".job",
//       ".lbr",
//       ".prt",
//       ".hpgl",
//       ".asc",
//     ],
//   }

//   const onDrop = useCallback(
//     (acceptedFiles: File[], rejectedFiles: any[]) => {
//       setFileUploadError(null)

//       // Handle rejected files
//       if (rejectedFiles.length > 0) {
//         const rejectedNames = rejectedFiles.map((f) => f.file.name).join(", ")
//         setFileUploadError(`Some files were rejected: ${rejectedNames}`)
//       }

//       // Filter files by size (5GB limit)
//       const validFiles: File[] = []
//       const oversizedFiles: string[] = []

//       acceptedFiles.forEach((file) => {
//         if (file.size > 5 * 1024 * 1024 * 1024) {
//           // 5GB limit
//           oversizedFiles.push(`${file.name} (${(file.size / (1024 * 1024 * 1024)).toFixed(2)}GB)`)
//         } else {
//           validFiles.push(file)
//         }
//       })

//       if (oversizedFiles.length > 0) {
//         setFileUploadError(`Files exceed 5GB limit: ${oversizedFiles.join(", ")}`)
//       }

//       // Add valid files
//       setSelectedFiles((prev) => [...prev, ...validFiles])

//       // Initialize upload tracking
//       const newUploadingFiles: UploadingFile[] = validFiles.map((file) => ({
//         file,
//         id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//         progress: 0,
//         status: "pending",
//         uploadedBytes: 0,
//       }))

//       setUploadingFiles((prev) => [...prev, ...newUploadingFiles])
//       setFileInfoOpen(true)
//     },
//     [setSelectedFiles, setFileUploadError],
//   )

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: acceptedFileTypes,
//     maxSize: 5 * 1024 * 1024 * 1024, // 5GB
//     multiple: true,
//   })

//   // Upload single file with progress tracking
//   const uploadSingleFile = async (uploadingFile: UploadingFile): Promise<any> => {
//     const { file, id } = uploadingFile

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       formData.append("files", file)

//       // Create XMLHttpRequest for progress tracking
//       const xhr = new XMLHttpRequest()

//       // Track upload progress
//       xhr.upload.addEventListener("progress", (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100)

//           setUploadingFiles((prev) =>
//             prev.map((f) =>
//               f.id === id
//                 ? {
//                     ...f,
//                     progress,
//                     uploadedBytes: event.loaded,
//                   }
//                 : f,
//             ),
//           )
//         }
//       })

//       // Handle successful upload
//       xhr.addEventListener("load", () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log("Upload response:", response) // Add logging

//             setUploadingFiles((prev) =>
//               prev.map((f) => (f.id === id ? { ...f, status: "completed", progress: 100 } : f)),
//             )

//             // Handle the response format from your backend
//             let fileData
//             if (response.data && Array.isArray(response.data)) {
//               fileData = response.data[0] // Take first file if array
//             } else if (response.data) {
//               fileData = response.data
//             } else {
//               fileData = response
//             }

//             resolve({
//               id: fileData?.id || id,
//               filename: fileData?.filename || file.name,
//               originalname: file.name,
//               size: file.size,
//               mimetype: file.type,
//             })
//           } catch (error) {
//             console.error("Error parsing response:", error, "Response text:", xhr.responseText)
//             setUploadingFiles((prev) =>
//               prev.map((f) => (f.id === id ? { ...f, status: "error", error: "Invalid server response" } : f)),
//             )
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           // Handle specific error codes
//           if (xhr.status === 413) {
//             errorMessage = "File too large for server. Please contact support for files over 5GB."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Please check your internet connection or try again later."
//           } else if (xhr.status === 403) {
//             errorMessage = "Access denied. Please check server permissions."
//           } else if (xhr.status >= 500) {
//             errorMessage = "Server error. Please try again later or contact support."
//           }

//           setUploadingFiles((prev) =>
//             prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)),
//           )
//           reject(new Error(errorMessage))
//         }
//       })

//       // Handle upload errors
//       xhr.addEventListener("error", () => {
//         const errorMessage = "Network error: Please check CORS settings and server configuration"
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Handle upload timeout
//       xhr.addEventListener("timeout", () => {
//         const errorMessage = "Upload timed out - file may be too large or connection too slow"
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Set timeout based on file size (minimum 10 minutes, up to 120 minutes for very large files)
//       const timeoutMinutes = Math.max(10, Math.min(120, Math.ceil(file.size / (1024 * 1024 * 5)))) // 5MB per minute
//       xhr.timeout = timeoutMinutes * 60 * 1000

//       // Update status to uploading
//       setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "uploading" } : f)))

//       // Start upload
//       xhr.open("POST", `${API_BASE_URL}/upload`)

//       // Add headers to help with CORS
//       xhr.setRequestHeader("Accept", "application/json")

//       xhr.send(formData)
//     })
//   }

//   // Start upload for all pending files
//   const handleUpload = async () => {
//     const pendingFiles = uploadingFiles.filter((f) => f.status === "pending")

//     if (pendingFiles.length === 0) {
//       setUserFriendlyError("No files to upload")
//       return
//     }

//     setIsUploading(true)
//     setFileUploadError(null)
//     setUserFriendlyError(null)

//     const successfulUploads: any[] = []
//     const failedUploads: string[] = []

//     try {
//       // Upload files one by one to avoid overwhelming the server
//       for (const file of pendingFiles) {
//         try {
//           setUserFriendlyError(`Uploading: ${file.file.name}`)
//           const result = await uploadSingleFile(file)
//           successfulUploads.push(result)
//         } catch (error) {
//           console.error(`Failed to upload ${file.file.name}:`, error)
//           failedUploads.push(file.file.name)
//         }

//         // Update overall progress
//         const completedFiles = uploadingFiles.filter((f) => f.status === "completed").length + successfulUploads.length
//         const totalFiles = uploadingFiles.length
//         const overallProgress = Math.round((completedFiles / totalFiles) * 100)
//         setUploadProgress(overallProgress)
//       }

//       if (successfulUploads.length > 0) {
//         onFilesUploaded(successfulUploads)
//         setUserFriendlyError(`Successfully uploaded ${successfulUploads.length} file(s)`)
//       }

//       if (failedUploads.length > 0) {
//         setFileUploadError(`Failed to upload: ${failedUploads.join(", ")}`)
//       }
//     } catch (error) {
//       console.error("Upload error:", error)
//       setFileUploadError("Upload failed. Please try again.")
//     } finally {
//       setIsUploading(false)
//       setUploadProgress(100)
//     }
//   }

//   // Remove file
//   const removeFile = (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile) {
//       // Remove from both arrays
//       setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId))
//       setSelectedFiles((prev) => prev.filter((f) => f.name !== uploadingFile.file.name))
//     }
//   }

//   // Download file
//   const downloadFile = (uploadingFile: UploadingFile) => {
//     const url = URL.createObjectURL(uploadingFile.file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = uploadingFile.file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Retry failed upload
//   const retryUpload = async (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile && uploadingFile.status === "error") {
//       try {
//         setUploadingFiles((prev) =>
//           prev.map((f) => (f.id === fileId ? { ...f, status: "pending", error: undefined, progress: 0 } : f)),
//         )

//         const result = await uploadSingleFile(uploadingFile)
//         onFilesUploaded([result])
//         setUserFriendlyError(`Successfully uploaded ${uploadingFile.file.name}`)
//       } catch (error) {
//         console.error("Retry failed:", error)
//         setFileUploadError(`Retry failed for ${uploadingFile.file.name}`)
//       }
//     }
//   }

//   // Get status icon
//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle className="h-4 w-4 text-green-500" />
//       case "error":
//         return <AlertCircle className="h-4 w-4 text-red-500" />
//       case "uploading":
//         return <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
//       default:
//         return <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
//     }
//   }

//   return (
//     <div className="space-y-4">
//       <div className="relative">
//         <Label className="block mb-2 text-sm font-medium text-gray-700">Upload Files (Up to 5GB each)</Label>

//         {/* Dropzone */}
//         <div
//           {...getRootProps()}
//           className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
//             isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
//           }`}
//         >
//           <input {...getInputProps()} />
//           <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
//           {isDragActive ? (
//             <p className="text-blue-600">Drop the files here...</p>
//           ) : (
//             <div>
//               <p className="text-gray-600 mb-1">Drag & drop files here, or click to select</p>
//               <p className="text-sm text-gray-500">Supports files up to 5GB each</p>
//             </div>
//           )}
//         </div>

//         {/* Upload button */}
//         {uploadingFiles.filter((f) => f.status === "pending").length > 0 && !isUploading && (
//           <div className="mt-4 flex justify-center">
//             <Button onClick={handleUpload} className="px-6 py-2 bg-green-600 text-white hover:bg-green-700">
//               Start Upload ({uploadingFiles.filter((f) => f.status === "pending").length} files)
//             </Button>
//           </div>
//         )}
//       </div>

//       <Accordion
//         type="single"
//         collapsible
//         className="w-full mt-4"
//         value={fileInfoOpen ? "file-info" : ""}
//         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//       >
//         <AccordionItem value="file-info">
//           <AccordionTrigger className="text-sm text-green-800 font-medium">
//             Accepted files and upload guidelines
//           </AccordionTrigger>
//           <AccordionContent>
//             <div className="border border-green-200 rounded-md p-4">
//               <p className="text-[12px] text-green-700 mb-2">Accepted file formats include:</p>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Archives:</span> zip, rar, tgz, tar.gz, 7z
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Documents:</span> pdf, doc, docx, xls, xlsx, csv, txt
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">CAD/CAM:</span> gbr, ger, drl, pcb, brd, sch
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Images:</span> jpg, jpeg, png, svg
//                 </div>
//               </div>

//               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                 <li>Maximum file size: 5GB per file</li>
//                 <li>Files uploaded as single units (no chunking)</li>
//                 <li>Automatic timeout based on file size</li>
//                 <li>Drag & drop multiple files supported</li>
//                 <li>Real-time upload progress tracking</li>
//                 <li>Retry failed uploads individually</li>
//               </ul>
//             </div>
//           </AccordionContent>
//         </AccordionItem>
//       </Accordion>

//       {fileUploadError && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{fileUploadError}</span>
//         </div>
//       )}

//       {userFriendlyError && (
//         <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative" role="alert">
//           <span className="block sm:inline">{userFriendlyError}</span>
//         </div>
//       )}

//       {uploadingFiles.length > 0 && (
//         <div className="mt-4">
//           <h4 className="text-sm font-medium mb-2">Files ({uploadingFiles.length}):</h4>
//           <ul className="space-y-3 max-h-80 overflow-y-auto">
//             {uploadingFiles.map((uploadingFile) => (
//               <li
//                 key={uploadingFile.id}
//                 className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded border"
//               >
//                 <div className="flex items-center space-x-3 flex-grow">
//                   {getStatusIcon(uploadingFile.status)}
//                   <div className="flex-grow">
//                     <div className="flex items-center justify-between">
//                       <span className="truncate font-medium">{uploadingFile.file.name}</span>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {uploadingFile.file.size >= 1024 * 1024 * 1024
//                           ? `${(uploadingFile.file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                           : `${(uploadingFile.file.size / (1024 * 1024)).toFixed(2)} MB`}
//                       </span>
//                     </div>

//                     {uploadingFile.status === "uploading" && (
//                       <div className="mt-2">
//                         <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
//                           <span>
//                             {uploadingFile.uploadedBytes >= 1024 * 1024 * 1024
//                               ? `${(uploadingFile.uploadedBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                               : `${(uploadingFile.uploadedBytes / (1024 * 1024)).toFixed(2)} MB`}{" "}
//                             uploaded
//                           </span>
//                           <span>{uploadingFile.progress}%</span>
//                         </div>
//                         <div className="w-full bg-gray-200 rounded-full h-2">
//                           <div
//                             className="bg-blue-600 h-2 rounded-full transition-all duration-300"
//                             style={{ width: `${uploadingFile.progress}%` }}
//                           ></div>
//                         </div>
//                       </div>
//                     )}

//                     {uploadingFile.status === "error" && uploadingFile.error && (
//                       <div className="mt-1 text-xs text-red-500">{uploadingFile.error}</div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-2 ml-4">
//                   {uploadingFile.status === "error" && (
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       onClick={() => retryUpload(uploadingFile.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       Retry
//                     </Button>
//                   )}

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => downloadFile(uploadingFile)}
//                     className="h-8 w-8"
//                   >
//                     <FaDownload size={14} />
//                     <span className="sr-only">Download</span>
//                   </Button>

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => removeFile(uploadingFile.id)}
//                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                     disabled={uploadingFile.status === "uploading"}
//                   >
//                     <X className="h-4 w-4" />
//                     <span className="sr-only">Remove</span>
//                   </Button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {isUploading && (
//         <div className="mt-4 bg-blue-50 p-4 rounded-md border border-blue-100">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-sm font-medium text-blue-700">Uploading Files</span>
//             <span className="text-xs font-medium text-blue-700">
//               {uploadingFiles.filter((f) => f.status === "completed").length} of {uploadingFiles.length} completed
//             </span>
//           </div>
//           <p className="text-xs text-gray-600 mt-1">
//             Large files may take several minutes to upload. Timeout is automatically adjusted based on file size.
//           </p>
//         </div>
//       )}
//     </div>
//   )
// }













// "use client"

// import type React from "react"
// import { useState, useCallback } from "react"
// import { Upload, X, CheckCircle, AlertCircle } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { useDropzone } from "react-dropzone"

// const API_BASE_URL = "https://server.networkpcb.com"

// interface FileUploadProps {
//   selectedFiles: File[]
//   setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>
//   onFilesUploaded: (uploadedFiles: { id: string }[]) => void
//   isUploading: boolean
//   setIsUploading: React.Dispatch<React.SetStateAction<boolean>>
//   uploadProgress: number
//   setUploadProgress: React.Dispatch<React.SetStateAction<number>>
//   fileUploadError: string | null
//   setFileUploadError: React.Dispatch<React.SetStateAction<string | null>>
//   userFriendlyError: string | null
//   setUserFriendlyError: React.Dispatch<React.SetStateAction<string | null>>
// }

// interface UploadingFile {
//   file: File
//   id: string
//   progress: number
//   status: "pending" | "uploading" | "completed" | "error"
//   error?: string
//   uploadedBytes: number
// }

// export default function FileUpload({
//   selectedFiles,
//   setSelectedFiles,
//   onFilesUploaded,
//   isUploading,
//   setIsUploading,
//   uploadProgress,
//   setUploadProgress,
//   fileUploadError,
//   setFileUploadError,
//   userFriendlyError,
//   setUserFriendlyError,
// }: FileUploadProps) {
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([])

//   const acceptedFileTypes = {
//     // Archives
//     "application/zip": [".zip"],
//     "application/x-rar-compressed": [".rar"],
//     "application/gzip": [".tgz", ".tar.gz"],
//     "application/x-7z-compressed": [".7z"],
//     // Documents
//     "application/pdf": [".pdf"],
//     "application/msword": [".doc"],
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
//     "application/vnd.ms-excel": [".xls"],
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
//     "text/csv": [".csv"],
//     "text/plain": [".txt"],
//     // Images
//     "image/jpeg": [".jpg", ".jpeg"],
//     "image/png": [".png"],
//     "image/svg+xml": [".svg"],
//     "image/bmp": [".bmp"],
//     "image/gif": [".gif"],
//     // CAD/PCB files (these will be treated as application/octet-stream)
//     "application/octet-stream": [
//       ".sch",
//       ".schdoc",
//       ".brd",
//       ".pcb",
//       ".pcbdoc",
//       ".dsn",
//       ".prjpcb",
//       ".dxf",
//       ".dwg",
//       ".step",
//       ".stp",
//       ".iges",
//       ".igs",
//       ".gbr",
//       ".ger",
//       ".gbl",
//       ".gtl",
//       ".gbs",
//       ".gts",
//       ".gbo",
//       ".gto",
//       ".gm1",
//       ".gko",
//       ".drl",
//       ".xln",
//       ".ncl",
//       ".nsv",
//       ".pos",
//       ".bom",
//       ".fab",
//       ".asm",
//       ".xmlz",
//       ".sim",
//       ".net",
//       ".specctra",
//       ".cam",
//       ".job",
//       ".lbr",
//       ".prt",
//       ".hpgl",
//       ".asc",
//     ],
//   }

//   const onDrop = useCallback(
//     (acceptedFiles: File[], rejectedFiles: any[]) => {
//       setFileUploadError(null)

//       // Handle rejected files
//       if (rejectedFiles.length > 0) {
//         const rejectedNames = rejectedFiles.map((f) => f.file.name).join(", ")
//         setFileUploadError(`Some files were rejected: ${rejectedNames}`)
//       }

//       // Filter files by size (5GB limit)
//       const validFiles: File[] = []
//       const oversizedFiles: string[] = []

//       acceptedFiles.forEach((file) => {
//         if (file.size > 5 * 1024 * 1024 * 1024) {
//           // 5GB limit
//           oversizedFiles.push(`${file.name} (${(file.size / (1024 * 1024 * 1024)).toFixed(2)}GB)`)
//         } else {
//           validFiles.push(file)
//         }
//       })

//       if (oversizedFiles.length > 0) {
//         setFileUploadError(`Files exceed 5GB limit: ${oversizedFiles.join(", ")}`)
//       }

//       // Add valid files
//       setSelectedFiles((prev) => [...prev, ...validFiles])

//       // Initialize upload tracking
//       const newUploadingFiles: UploadingFile[] = validFiles.map((file) => ({
//         file,
//         id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//         progress: 0,
//         status: "pending",
//         uploadedBytes: 0,
//       }))

//       setUploadingFiles((prev) => [...prev, ...newUploadingFiles])
//       setFileInfoOpen(true)
//     },
//     [setSelectedFiles, setFileUploadError],
//   )

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: acceptedFileTypes,
//     maxSize: 5 * 1024 * 1024 * 1024, // 5GB
//     multiple: true,
//   })

//   // Upload single file with progress tracking
//   const uploadSingleFile = async (uploadingFile: UploadingFile): Promise<any> => {
//     const { file, id } = uploadingFile

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       formData.append("files", file)

//       // Create XMLHttpRequest for progress tracking
//       const xhr = new XMLHttpRequest()

//       console.log(`🚀 Starting upload for: ${file.name} (${file.size} bytes)`)

//       // Set initial progress to 0 before starting
//       setUploadingFiles((prevFiles) => {
//         const updatedFiles = prevFiles.map((f) =>
//           f.id === id
//             ? {
//                 ...f,
//                 progress: 0,
//                 uploadedBytes: 0,
//                 status: "uploading" as const,
//               }
//             : f,
//         )
//         return updatedFiles
//       })

//       // Force overall progress to 0 at start
//       setUploadProgress(0)

//       // Track upload progress
//       xhr.upload.addEventListener("progress", (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100)
//           console.log(`📊 Progress for ${file.name}: ${progress}% (${event.loaded}/${event.total} bytes)`)

//           setUploadingFiles((prevFiles) => {
//             const updatedFiles = prevFiles.map((f) =>
//               f.id === id
//                 ? {
//                     ...f,
//                     progress,
//                     uploadedBytes: event.loaded,
//                     status: "uploading" as const,
//                   }
//                 : f,
//             )

//             // Calculate overall progress with the updated files
//             let totalBytes = 0
//             let uploadedBytes = 0

//             updatedFiles.forEach((file) => {
//               const fileSize = file.file.size
//               totalBytes += fileSize

//               if (file.status === "completed") {
//                 uploadedBytes += fileSize
//               } else if (file.status === "uploading") {
//                 uploadedBytes += file.uploadedBytes
//               }
//               // Don't count pending or error files
//             })

//             const overallProgress = totalBytes > 0 ? Math.round((uploadedBytes / totalBytes) * 100) : 0
//             console.log(`📈 Overall progress: ${overallProgress}% (${uploadedBytes}/${totalBytes} bytes)`)

//             // Update progress directly
//             setUploadProgress(overallProgress)

//             return updatedFiles
//           })
//         }
//       })

//       // Rest of the function remains the same...
//       // Handle successful upload
//       xhr.addEventListener("load", () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log(`✅ Upload completed for: ${file.name}`, response)

//             setUploadingFiles((prevFiles) => {
//               const updatedFiles = prevFiles.map((f) =>
//                 f.id === id ? { ...f, status: "completed", progress: 100, uploadedBytes: file.size } : f,
//               )

//               // Calculate overall progress with completed file
//               let totalBytes = 0
//               let uploadedBytes = 0

//               updatedFiles.forEach((file) => {
//                 const fileSize = file.file.size
//                 totalBytes += fileSize

//                 if (file.status === "completed") {
//                   uploadedBytes += fileSize
//                 } else if (file.status === "uploading") {
//                   uploadedBytes += file.uploadedBytes
//                 }
//               })

//               const overallProgress = totalBytes > 0 ? Math.round((uploadedBytes / totalBytes) * 100) : 0
//               console.log(`🎯 Final progress after completion: ${overallProgress}%`)
//               setUploadProgress(overallProgress)

//               return updatedFiles
//             })

//             // Handle the response format from your backend
//             let fileData
//             if (response.data && Array.isArray(response.data)) {
//               fileData = response.data[0]
//             } else if (response.data) {
//               fileData = response.data
//             } else {
//               fileData = response
//             }

//             resolve({
//               id: fileData?.id || id,
//               filename: fileData?.filename || file.name,
//               originalname: file.name,
//               size: file.size,
//               mimetype: file.type,
//             })
//           } catch (error) {
//             console.error(`❌ Error parsing response for ${file.name}:`, error)
//             setUploadingFiles((prev) =>
//               prev.map((f) => (f.id === id ? { ...f, status: "error", error: "Invalid server response" } : f)),
//             )
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           if (xhr.status === 413) {
//             errorMessage = "File too large for server. Please contact support for files over 5GB."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Please check your internet connection or try again later."
//           } else if (xhr.status === 403) {
//             errorMessage = "Access denied. Please check server permissions."
//           } else if (xhr.status >= 500) {
//             errorMessage = "Server error. Please try again later or contact support."
//           }

//           console.error(`❌ Upload failed for ${file.name}:`, errorMessage)
//           setUploadingFiles((prev) =>
//             prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)),
//           )
//           reject(new Error(errorMessage))
//         }
//       })

//       // Handle upload errors
//       xhr.addEventListener("error", () => {
//         const errorMessage = "Network error: Please check CORS settings and server configuration"
//         console.error(`❌ Network error for ${file.name}`)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Handle upload timeout
//       xhr.addEventListener("timeout", () => {
//         const errorMessage = "Upload timed out - file may be too large or connection too slow"
//         console.error(`⏰ Timeout for ${file.name}`)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Set timeout based on file size (minimum 10 minutes, up to 120 minutes for very large files)
//       const timeoutMinutes = Math.max(10, Math.min(120, Math.ceil(file.size / (1024 * 1024 * 5)))) // 5MB per minute
//       xhr.timeout = timeoutMinutes * 60 * 1000

//       // Update status to uploading
//       setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "uploading", progress: 0 } : f)))

//       // Start upload
//       xhr.open("POST", `${API_BASE_URL}/upload`)

//       // Add headers to help with CORS
//       xhr.setRequestHeader("Accept", "application/json")

//       console.log(`📤 Starting XMLHttpRequest for: ${file.name}`)
//       xhr.send(formData)
//     })
//   }

//   // Add this new function to calculate overall progress more accurately

//   // Replace the handleUpload function with this improved version that calculates progress more accurately
//   const handleUpload = async () => {
//     const pendingFiles = uploadingFiles.filter((f) => f.status === "pending")

//     if (pendingFiles.length === 0) {
//       setUserFriendlyError("No files to upload")
//       return
//     }

//     console.log(`🎬 Starting upload process for ${pendingFiles.length} files`)
//     setIsUploading(true)
//     setFileUploadError(null)
//     setUserFriendlyError(null)

//     // Force progress to 0 at start
//     setUploadProgress(0)

//     // Small delay to ensure UI updates with 0% before starting
//     await new Promise((resolve) => setTimeout(resolve, 50))

//     const successfulUploads: any[] = []
//     const failedUploads: string[] = []

//     try {
//       // Upload files one by one to avoid overwhelming the server
//       for (const file of pendingFiles) {
//         try {
//           setUserFriendlyError(`Uploading: ${file.file.name}`)
//           const result = await uploadSingleFile(file)
//           successfulUploads.push(result)
//           console.log(`✅ Successfully uploaded: ${file.file.name}`)
//         } catch (error) {
//           console.error(`❌ Failed to upload ${file.file.name}:`, error)
//           failedUploads.push(file.file.name)
//         }
//       }

//       if (successfulUploads.length > 0) {
//         onFilesUploaded(successfulUploads)
//         setUserFriendlyError(`Successfully uploaded ${successfulUploads.length} file(s)`)
//       }

//       if (failedUploads.length > 0) {
//         setFileUploadError(`Failed to upload: ${failedUploads.join(", ")}`)
//       }

//       console.log(`🏁 Upload process completed. Success: ${successfulUploads.length}, Failed: ${failedUploads.length}`)
//     } catch (error) {
//       console.error("Upload error:", error)
//       setFileUploadError("Upload failed. Please try again.")
//     } finally {
//       setIsUploading(false)
//     }
//   }

//   // Remove file
//   const removeFile = (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile) {
//       // Remove from both arrays
//       setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId))
//       setSelectedFiles((prev) => prev.filter((f) => f.name !== uploadingFile.file.name))
//     }
//   }

//   // Download file
//   const downloadFile = (uploadingFile: UploadingFile) => {
//     const url = URL.createObjectURL(uploadingFile.file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = uploadingFile.file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Retry failed upload
//   const retryUpload = async (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile && uploadingFile.status === "error") {
//       try {
//         setUploadingFiles((prev) =>
//           prev.map((f) => (f.id === fileId ? { ...f, status: "pending", error: undefined, progress: 0 } : f)),
//         )

//         const result = await uploadSingleFile(uploadingFile)
//         onFilesUploaded([result])
//         setUserFriendlyError(`Successfully uploaded ${uploadingFile.file.name}`)
//       } catch (error) {
//         console.error("Retry failed:", error)
//         setFileUploadError(`Retry failed for ${uploadingFile.file.name}`)
//       }
//     }
//   }

//   // Get status icon
//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle className="h-4 w-4 text-green-500" />
//       case "error":
//         return <AlertCircle className="h-4 w-4 text-red-500" />
//       case "uploading":
//         return <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
//       default:
//         return <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
//     }
//   }

//   return (
//     <div className="space-y-4">
//       <div className="relative">
//         <Label className="block mb-2 text-sm font-medium text-gray-700">Upload Files (Up to 5GB each)</Label>

//         {/* Dropzone */}
//         <div
//           {...getRootProps()}
//           className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
//             isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
//           }`}
//         >
//           <input {...getInputProps()} />
//           <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
//           {isDragActive ? (
//             <p className="text-blue-600">Drop the files here...</p>
//           ) : (
//             <div>
//               <p className="text-gray-600 mb-1">Drag & drop files here, or click to select</p>
//               <p className="text-sm text-gray-500">Supports files up to 5GB each</p>
//             </div>
//           )}
//         </div>

//         {/* Upload button */}
//         {uploadingFiles.filter((f) => f.status === "pending").length > 0 && !isUploading && (
//           <div className="mt-4 flex justify-center">
//             <Button onClick={handleUpload} className="px-6 py-2 bg-green-600 text-white hover:bg-green-700">
//               Start Upload ({uploadingFiles.filter((f) => f.status === "pending").length} files)
//             </Button>
//           </div>
//         )}
//       </div>

//       <Accordion
//         type="single"
//         collapsible
//         className="w-full mt-4"
//         value={fileInfoOpen ? "file-info" : ""}
//         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//       >
//         <AccordionItem value="file-info">
//           <AccordionTrigger className="text-sm text-green-800 font-medium">
//             Accepted files and upload guidelines
//           </AccordionTrigger>
//           <AccordionContent>
//             <div className="border border-green-200 rounded-md p-4">
//               <p className="text-[12px] text-green-700 mb-2">Accepted file formats include:</p>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Archives:</span> zip, rar, tgz, tar.gz, 7z
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Documents:</span> pdf, doc, docx, xls, xlsx, csv, txt
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">CAD/CAM:</span> gbr, ger, drl, pcb, brd, sch
//                 </div>
//                 <div className="text-xs text-green-700">
//                   <span className="font-medium">Images:</span> jpg, jpeg, png, svg
//                 </div>
//               </div>

//               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                 <li>Maximum file size: 5GB per file</li>
//                 <li>Files uploaded as single units (no chunking)</li>
//                 <li>Automatic timeout based on file size</li>
//                 <li>Drag & drop multiple files supported</li>
//                 <li>Real-time upload progress tracking</li>
//                 <li>Retry failed uploads individually</li>
//               </ul>
//             </div>
//           </AccordionContent>
//         </AccordionItem>
//       </Accordion>

//       {fileUploadError && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{fileUploadError}</span>
//         </div>
//       )}

//       {userFriendlyError && (
//         <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative" role="alert">
//           <span className="block sm:inline">{userFriendlyError}</span>
//         </div>
//       )}

//       {isUploading && (
//         <div className="mt-4 bg-blue-50 p-4 rounded-md border border-blue-100">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-sm font-medium text-blue-700">Uploading Files</span>
//             <span className="text-xs font-medium text-blue-700">
//               {uploadingFiles.filter((f) => f.status === "completed").length} of {uploadingFiles.length} completed
//             </span>
//           </div>
//           <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
//             <div
//               className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
//               style={{ width: `${uploadProgress}%` }}
//             ></div>
//           </div>
//           <div className="flex justify-between text-xs text-gray-600">
//             <span>{uploadProgress}% complete</span>
//             <span>
//               {uploadingFiles.filter((f) => f.status === "completed").length} completed,
//               {uploadingFiles.filter((f) => f.status === "uploading").length} in progress,
//               {uploadingFiles.filter((f) => f.status === "pending").length} pending
//             </span>
//           </div>
//           <p className="text-xs text-gray-600 mt-2">
//             Large files may take several minutes to upload. Timeout is automatically adjusted based on file size.
//           </p>
//         </div>
//       )}

//       {uploadingFiles.length > 0 && (
//         <div className="mt-4">
//           <h4 className="text-sm font-medium mb-2">Files ({uploadingFiles.length}):</h4>
//           <ul className="space-y-3 max-h-80 overflow-y-auto">
//             {uploadingFiles.map((uploadingFile) => (
//               <li
//                 key={uploadingFile.id}
//                 className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded border"
//               >
//                 <div className="flex items-center space-x-3 flex-grow">
//                   {getStatusIcon(uploadingFile.status)}
//                   <div className="flex-grow">
//                     <div className="flex items-center justify-between">
//                       <span className="truncate font-medium">{uploadingFile.file.name}</span>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {uploadingFile.file.size >= 1024 * 1024 * 1024
//                           ? `${(uploadingFile.file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                           : `${(uploadingFile.file.size / (1024 * 1024)).toFixed(2)} MB`}
//                       </span>
//                     </div>

//                     {uploadingFile.status === "uploading" && (
//                       <div className="mt-2">
//                         <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
//                           <span>
//                             {uploadingFile.uploadedBytes >= 1024 * 1024 * 1024
//                               ? `${(uploadingFile.uploadedBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                               : `${(uploadingFile.uploadedBytes / (1024 * 1024)).toFixed(2)} MB`}{" "}
//                             uploaded
//                           </span>
//                           <span>{uploadingFile.progress}%</span>
//                         </div>
//                         <div className="w-full bg-gray-200 rounded-full h-2">
//                           <div
//                             className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
//                             style={{ width: `${uploadingFile.progress}%` }}
//                           ></div>
//                         </div>
//                       </div>
//                     )}

//                     {uploadingFile.status === "error" && uploadingFile.error && (
//                       <div className="mt-1 text-xs text-red-500">{uploadingFile.error}</div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-2 ml-4">
//                   {uploadingFile.status === "error" && (
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       onClick={() => retryUpload(uploadingFile.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       Retry
//                     </Button>
//                   )}

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => downloadFile(uploadingFile)}
//                     className="h-8 w-8"
//                   >
//                     <FaDownload size={14} />
//                     <span className="sr-only">Download</span>
//                   </Button>

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => removeFile(uploadingFile.id)}
//                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                     disabled={uploadingFile.status === "uploading"}
//                   >
//                     <X className="h-4 w-4" />
//                     <span className="sr-only">Remove</span>
//                   </Button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   )
// }












// "use client"

// import type React from "react"
// import { useState, useCallback } from "react"
// import { Upload, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { useDropzone } from "react-dropzone"

// const API_BASE_URL = "https://server.networkpcb.com"

// interface FileUploadProps {
//   selectedFiles: File[]
//   setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>
//   onFilesUploaded: (uploadedFiles: { id: string }[]) => void
//   isUploading: boolean
//   setIsUploading: React.Dispatch<React.SetStateAction<boolean>>
//   uploadProgress: number
//   setUploadProgress: React.Dispatch<React.SetStateAction<number>>
//   fileUploadError: string | null
//   setFileUploadError: React.Dispatch<React.SetStateAction<string | null>>
//   userFriendlyError: string | null
//   setUserFriendlyError: React.Dispatch<React.SetStateAction<string | null>>
// }

// interface UploadingFile {
//   file: File
//   id: string
//   progress: number
//   status: "pending" | "uploading" | "completed" | "error"
//   error?: string
//   uploadedBytes: number
// }

// export default function FileUpload({
//   selectedFiles,
//   setSelectedFiles,
//   onFilesUploaded,
//   isUploading,
//   setIsUploading,
//   uploadProgress,
//   setUploadProgress,
//   fileUploadError,
//   setFileUploadError,
//   userFriendlyError,
//   setUserFriendlyError,
// }: FileUploadProps) {
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([])
//   const [currentlyUploadingFile, setCurrentlyUploadingFile] = useState<string | null>(null)

//   const acceptedFileTypes = {
//     // Archives
//     "application/zip": [".zip"],
//     "application/x-rar-compressed": [".rar"],
//     "application/gzip": [".tgz", ".tar.gz"],
//     "application/x-7z-compressed": [".7z"],
//     // Documents
//     "application/pdf": [".pdf"],
//     "application/msword": [".doc"],
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
//     "application/vnd.ms-excel": [".xls"],
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
//     "text/csv": [".csv"],
//     "text/plain": [".txt"],
//     // Images
//     "image/jpeg": [".jpg", ".jpeg"],
//     "image/png": [".png"],
//     "image/svg+xml": [".svg"],
//     "image/bmp": [".bmp"],
//     "image/gif": [".gif"],
//     // CAD/PCB files (these will be treated as application/octet-stream)
//     "application/octet-stream": [
//       ".sch",
//       ".schdoc",
//       ".brd",
//       ".pcb",
//       ".pcbdoc",
//       ".dsn",
//       ".prjpcb",
//       ".dxf",
//       ".dwg",
//       ".step",
//       ".stp",
//       ".iges",
//       ".igs",
//       ".gbr",
//       ".ger",
//       ".gbl",
//       ".gtl",
//       ".gbs",
//       ".gts",
//       ".gbo",
//       ".gto",
//       ".gm1",
//       ".gko",
//       ".drl",
//       ".xln",
//       ".ncl",
//       ".nsv",
//       ".pos",
//       ".bom",
//       ".fab",
//       ".asm",
//       ".xmlz",
//       ".sim",
//       ".net",
//       ".specctra",
//       ".cam",
//       ".job",
//       ".lbr",
//       ".prt",
//       ".hpgl",
//       ".asc",
//     ],
//   }

//   const onDrop = useCallback(
//     (acceptedFiles: File[], rejectedFiles: any[]) => {
//       setFileUploadError(null)

//       // Handle rejected files
//       if (rejectedFiles.length > 0) {
//         const rejectedNames = rejectedFiles.map((f) => f.file.name).join(", ")
//         setFileUploadError(`Some files were rejected: ${rejectedNames}`)
//       }

//       // Filter files by size (5GB limit)
//       const validFiles: File[] = []
//       const oversizedFiles: string[] = []

//       acceptedFiles.forEach((file) => {
//         if (file.size > 5 * 1024 * 1024 * 1024) {
//           // 5GB limit
//           oversizedFiles.push(`${file.name} (${(file.size / (1024 * 1024 * 1024)).toFixed(2)}GB)`)
//         } else {
//           validFiles.push(file)
//         }
//       })

//       if (oversizedFiles.length > 0) {
//         setFileUploadError(`Files exceed 5GB limit: ${oversizedFiles.join(", ")}`)
//       }

//       // Add valid files
//       setSelectedFiles((prev) => [...prev, ...validFiles])

//       // Initialize upload tracking
//       const newUploadingFiles: UploadingFile[] = validFiles.map((file) => ({
//         file,
//         id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//         progress: 0,
//         status: "pending",
//         uploadedBytes: 0,
//       }))

//       setUploadingFiles((prev) => [...prev, ...newUploadingFiles])
//       setFileInfoOpen(true)
//     },
//     [setSelectedFiles, setFileUploadError],
//   )

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: acceptedFileTypes,
//     maxSize: 5 * 1024 * 1024 * 1024, // 5GB
//     multiple: true,
//   })

//   // Upload single file with progress tracking
//   const uploadSingleFile = async (uploadingFile: UploadingFile): Promise<any> => {
//     const { file, id } = uploadingFile

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       formData.append("files", file)

//       // Create XMLHttpRequest for progress tracking
//       const xhr = new XMLHttpRequest()

//       console.log(`🚀 Starting upload for: ${file.name} (${file.size} bytes)`)
//       setCurrentlyUploadingFile(file.name)

//       // Set initial progress to 0 before starting
//       setUploadingFiles((prevFiles) => {
//         const updatedFiles = prevFiles.map((f) =>
//           f.id === id
//             ? {
//                 ...f,
//                 progress: 0,
//                 uploadedBytes: 0,
//                 status: "uploading" as const,
//               }
//             : f,
//         )
//         return updatedFiles
//       })

//       // Track upload progress
//       xhr.upload.addEventListener("progress", (event) => {
//         if (event.lengthComputable) {
//           const progress = Math.round((event.loaded / event.total) * 100)

//           setUploadingFiles((prevFiles) => {
//             const updatedFiles = prevFiles.map((f) =>
//               f.id === id
//                 ? {
//                     ...f,
//                     progress,
//                     uploadedBytes: event.loaded,
//                     status: "uploading" as const,
//                   }
//                 : f,
//             )
//             return updatedFiles
//           })
//         }
//       })

//       // Handle successful upload
//       xhr.addEventListener("load", () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log(`✅ Upload completed for: ${file.name}`, response)
//             setCurrentlyUploadingFile(null)

//             setUploadingFiles((prevFiles) => {
//               const updatedFiles = prevFiles.map((f) =>
//                 f.id === id ? { ...f, status: "completed", progress: 100, uploadedBytes: file.size } : f,
//               )
//               return updatedFiles
//             })

//             // Handle the response format from your backend
//             let fileData
//             if (response.data && Array.isArray(response.data)) {
//               fileData = response.data[0]
//             } else if (response.data) {
//               fileData = response.data
//             } else {
//               fileData = response
//             }

//             resolve({
//               id: fileData?.id || id,
//               filename: fileData?.filename || file.name,
//               originalname: file.name,
//               size: file.size,
//               mimetype: file.type,
//             })
//           } catch (error) {
//             console.error(`❌ Error parsing response for ${file.name}:`, error)
//             setCurrentlyUploadingFile(null)
//             setUploadingFiles((prev) =>
//               prev.map((f) => (f.id === id ? { ...f, status: "error", error: "Invalid server response" } : f)),
//             )
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           if (xhr.status === 413) {
//             errorMessage = "File too large for server. Please contact support for files over 5GB."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Please check your internet connection or try again later."
//           } else if (xhr.status === 403) {
//             errorMessage = "Access denied. Please check server permissions."
//           } else if (xhr.status >= 500) {
//             errorMessage = "Server error. Please try again later or contact support."
//           }

//           console.error(`❌ Upload failed for ${file.name}:`, errorMessage)
//           setCurrentlyUploadingFile(null)
//           setUploadingFiles((prev) =>
//             prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)),
//           )
//           reject(new Error(errorMessage))
//         }
//       })

//       // Handle upload errors
//       xhr.addEventListener("error", () => {
//         const errorMessage = "Network error: Please check CORS settings and server configuration"
//         console.error(`❌ Network error for ${file.name}`)
//         setCurrentlyUploadingFile(null)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Handle upload timeout
//       xhr.addEventListener("timeout", () => {
//         const errorMessage = "Upload timed out - file may be too large or connection too slow"
//         console.error(`⏰ Timeout for ${file.name}`)
//         setCurrentlyUploadingFile(null)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       // Set timeout based on file size (minimum 10 minutes, up to 120 minutes for very large files)
//       const timeoutMinutes = Math.max(10, Math.min(120, Math.ceil(file.size / (1024 * 1024 * 5)))) // 5MB per minute
//       xhr.timeout = timeoutMinutes * 60 * 1000

//       // Update status to uploading
//       setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "uploading", progress: 0 } : f)))

//       // Start upload
//       xhr.open("POST", `${API_BASE_URL}/upload`)

//       // Add headers to help with CORS
//       xhr.setRequestHeader("Accept", "application/json")

//       console.log(`📤 Starting XMLHttpRequest for: ${file.name}`)
//       xhr.send(formData)
//     })
//   }

//   // Replace the handleUpload function with this improved version that calculates progress more accurately
//   const handleUpload = async () => {
//     const pendingFiles = uploadingFiles.filter((f) => f.status === "pending")

//     if (pendingFiles.length === 0) {
//       setUserFriendlyError("No files to upload")
//       return
//     }

//     console.log(`🎬 Starting upload process for ${pendingFiles.length} files`)
//     setIsUploading(true)
//     setFileUploadError(null)
//     setUserFriendlyError(null)

//     // Small delay to ensure UI updates before starting
//     await new Promise((resolve) => setTimeout(resolve, 50))

//     const successfulUploads: any[] = []
//     const failedUploads: string[] = []

//     try {
//       // Upload files one by one to avoid overwhelming the server
//       for (const file of pendingFiles) {
//         try {
//           setUserFriendlyError(`Uploading: ${file.file.name}`)
//           const result = await uploadSingleFile(file)
//           successfulUploads.push(result)
//           console.log(`✅ Successfully uploaded: ${file.file.name}`)
//         } catch (error) {
//           console.error(`❌ Failed to upload ${file.file.name}:`, error)
//           failedUploads.push(file.file.name)
//         }
//       }

//       if (successfulUploads.length > 0) {
//         onFilesUploaded(successfulUploads)
//         setUserFriendlyError(`Successfully uploaded ${successfulUploads.length} file(s)`)
//       }

//       if (failedUploads.length > 0) {
//         setFileUploadError(`Failed to upload: ${failedUploads.join(", ")}`)
//       }

//       console.log(`🏁 Upload process completed. Success: ${successfulUploads.length}, Failed: ${failedUploads.length}`)
//     } catch (error) {
//       console.error("Upload error:", error)
//       setFileUploadError("Upload failed. Please try again.")
//     } finally {
//       setIsUploading(false)
//       setCurrentlyUploadingFile(null)
//     }
//   }

//   // Remove file
//   const removeFile = (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile) {
//       // Remove from both arrays
//       setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId))
//       setSelectedFiles((prev) => prev.filter((f) => f.name !== uploadingFile.file.name))
//     }
//   }

//   // Download file
//   const downloadFile = (uploadingFile: UploadingFile) => {
//     const url = URL.createObjectURL(uploadingFile.file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = uploadingFile.file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Retry failed upload
//   const retryUpload = async (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile && uploadingFile.status === "error") {
//       try {
//         setUploadingFiles((prev) =>
//           prev.map((f) => (f.id === fileId ? { ...f, status: "pending", error: undefined, progress: 0 } : f)),
//         )

//         const result = await uploadSingleFile(uploadingFile)
//         onFilesUploaded([result])
//         setUserFriendlyError(`Successfully uploaded ${uploadingFile.file.name}`)
//       } catch (error) {
//         console.error("Retry failed:", error)
//         setFileUploadError(`Retry failed for ${uploadingFile.file.name}`)
//       }
//     }
//   }

//   // Get status icon
//   const getStatusIcon = (status: string, fileName: string) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle className="h-4 w-4 text-green-500" />
//       case "error":
//         return <AlertCircle className="h-4 w-4 text-red-500" />
//       case "uploading":
//         return (
//           <div className="flex items-center">
//             <Loader2 className="h-4 w-4 text-blue-500 animate-spin mr-1" />
//             {currentlyUploadingFile === fileName && (
//               <span className="text-xs text-blue-500 animate-pulse">Uploading...</span>
//             )}
//           </div>
//         )
//       default:
//         return <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
//     }
//   }

//   // Count files by status
//   const pendingCount = uploadingFiles.filter((f) => f.status === "pending").length
//   const uploadingCount = uploadingFiles.filter((f) => f.status === "uploading").length
//   const completedCount = uploadingFiles.filter((f) => f.status === "completed").length
//   const errorCount = uploadingFiles.filter((f) => f.status === "error").length

//   return (
//     <div className="space-y-4">
//       <div className="relative">
//         <Label className="block mb-2 text-sm font-medium text-gray-700">Upload Files (Up to 5GB each)</Label>

//         {/* Dropzone */}
//         <div
//           {...getRootProps()}
//           className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
//             isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
//           }`}
//         >
//           <input {...getInputProps()} />
//           <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
//           {isDragActive ? (
//             <p className="text-blue-600">Drop the files here...</p>
//           ) : (
//             <div>
//               <p className="text-gray-600 mb-1">Drag & drop files here, or click to select</p>
//               <p className="text-sm text-gray-500">Supports files up to 5GB each</p>
//             </div>
//           )}
//         </div>

//         {/* Upload button */}
//         {pendingCount > 0 && !isUploading && (
//           <div className="mt-4 flex justify-center">
//             <Button onClick={handleUpload} className="px-6 py-2 bg-green-600 text-white hover:bg-green-700">
//               Start Upload ({pendingCount} files)
//             </Button>
//           </div>
//         )}
//       </div>

//       <Accordion
//         type="single"
//         collapsible
//         className="w-full mt-4"
//         value={fileInfoOpen ? "file-info" : ""}
//         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//       >
//         <AccordionItem value="file-info">
//           <AccordionTrigger className="text-sm text-green-800 font-medium">
//             Accepted files and upload guidelines
//           </AccordionTrigger>
//           <AccordionContent>
//             <div className="border border-green-200 rounded-md p-4">
//               <p className="text-[12px] text-green-700 mb-2">
//                 Zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files
//               </p>

//               <div className="text-xs text-green-700 mb-3">
//                 <p className="font-medium mb-1">Supported formats:</p>
//                 <p className="break-words">
//                   [zip, rar, xls, xlsx, doc, docx, csv, pdf, txt, sch, schdoc, brd, pcb,
//                   pcbdoc, dsn, svg, prjpcb, dxf, dwg, step, stp, iges, igs, gbr, ger, gbl,
//                   gtl, gbs, gts, gbo, gto, gm1, gko, drl, xln, ncl, pos, bom, fab, asm,
//                   tgz, tar.gz, xmlz, sim, net, specctra, cam, job, lbr, prt, jpg, jpeg, png,
//                   hpgl, asc, svg]
//                 </p>
//               </div>

//               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                 <li>Zip files within Zip files are not accepted and will be rejected</li>
//                 <li>Nested archives are limited to one level deep</li>
//                 <li>BOM and P&P files must be included within zip or rar archives</li>
//                 <li>For development mode, file uploads are simulated</li>
//                 <li>Maximum file size: 5GB per file</li>
               
//               </ul>
//             </div>
//           </AccordionContent>
//         </AccordionItem>
//       </Accordion>

//       {fileUploadError && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{fileUploadError}</span>
//         </div>
//       )}

//       {userFriendlyError && (
//         <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative" role="alert">
//           <span className="block sm:inline">{userFriendlyError}</span>
//         </div>
//       )}

//       {isUploading && (
//         <div className="mt-4 bg-blue-50 p-4 rounded-md border border-blue-100">
//           <div className="flex items-center justify-between mb-2">
//             <div className="flex items-center">
//               <Loader2 className="h-5 w-5 text-blue-600 animate-spin mr-2" />
//               <span className="text-sm font-medium text-blue-700">
//                 {currentlyUploadingFile ? `Uploading: ${currentlyUploadingFile}` : "Uploading Files..."}
//               </span>
//             </div>
//             <span className="text-xs font-medium text-blue-700">
//               {completedCount} of {uploadingFiles.length} completed
//             </span>
//           </div>

//           <div className="flex flex-wrap gap-2 mt-3">
//             {pendingCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                 {pendingCount} pending
//               </span>
//             )}
//             {uploadingCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                 <Loader2 className="h-3 w-3 mr-1 animate-spin" />
//                 {uploadingCount} uploading
//               </span>
//             )}
//             {completedCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                 <CheckCircle className="h-3 w-3 mr-1" />
//                 {completedCount} completed
//               </span>
//             )}
//             {errorCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
//                 <AlertCircle className="h-3 w-3 mr-1" />
//                 {errorCount} failed
//               </span>
//             )}
//           </div>

//           <p className="text-xs text-gray-600 mt-3">
//             Large files may take several minutes to upload. Please keep this window open until the upload completes.
//           </p>
//         </div>
//       )}

//       {uploadingFiles.length > 0 && (
//         <div className="mt-4">
//           <h4 className="text-sm font-medium mb-2">Files ({uploadingFiles.length}):</h4>
//           <ul className="space-y-3 max-h-80 overflow-y-auto">
//             {uploadingFiles.map((uploadingFile) => (
//               <li
//                 key={uploadingFile.id}
//                 className={`flex items-center justify-between text-sm p-3 rounded border ${
//                   uploadingFile.status === "uploading"
//                     ? "bg-blue-50 border-blue-200"
//                     : uploadingFile.status === "completed"
//                       ? "bg-green-50 border-green-200"
//                       : uploadingFile.status === "error"
//                         ? "bg-red-50 border-red-200"
//                         : "bg-gray-50 border-gray-200"
//                 }`}
//               >
//                 <div className="flex items-center space-x-3 flex-grow">
//                   {getStatusIcon(uploadingFile.status, uploadingFile.file.name)}
//                   <div className="flex-grow">
//                     <div className="flex items-center justify-between">
//                       <span className="truncate font-medium">{uploadingFile.file.name}</span>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {uploadingFile.file.size >= 1024 * 1024 * 1024
//                           ? `${(uploadingFile.file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                           : `${(uploadingFile.file.size / (1024 * 1024)).toFixed(2)} MB`}
//                       </span>
//                     </div>

//                     {uploadingFile.status === "uploading" && (
//                       <div className="mt-2">
//                         <div className="flex items-center space-x-2">
//                           <div className="flex-grow h-1.5 bg-blue-100 rounded-full overflow-hidden">
//                             <div
//                               className="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out"
//                               style={{ width: `${uploadingFile.progress}%` }}
//                             ></div>
//                           </div>
//                           <span className="text-xs font-medium text-blue-600 animate-pulse">Uploading...</span>
//                         </div>
//                       </div>
//                     )}

//                     {uploadingFile.status === "completed" && (
//                       <div className="mt-1 text-xs text-green-600 flex items-center">
//                         <CheckCircle className="h-3 w-3 mr-1" />
//                         Upload complete
//                       </div>
//                     )}

//                     {uploadingFile.status === "error" && uploadingFile.error && (
//                       <div className="mt-1 text-xs text-red-500 flex items-center">
//                         <AlertCircle className="h-3 w-3 mr-1" />
//                         {uploadingFile.error}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-2 ml-4">
//                   {uploadingFile.status === "error" && (
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       onClick={() => retryUpload(uploadingFile.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       Retry
//                     </Button>
//                   )}

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => downloadFile(uploadingFile)}
//                     className="h-8 w-8"
//                   >
//                     <FaDownload size={14} />
//                     <span className="sr-only">Download</span>
//                   </Button>

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => removeFile(uploadingFile.id)}
//                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                     disabled={uploadingFile.status === "uploading"}
//                   >
//                     <X className="h-4 w-4" />
//                     <span className="sr-only">Remove</span>
//                   </Button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   )
// }













// "use client"

// import type React from "react"
// import { useState, useCallback } from "react"
// import { Upload, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
// import { FaDownload } from "react-icons/fa"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { useDropzone } from "react-dropzone"

// const API_BASE_URL = "https://server.networkpcb.com"

// interface FileUploadProps {
//   selectedFiles: File[]
//   setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>
//   onFilesUploaded: (uploadedFiles: { id: string }[]) => void
//   isUploading: boolean
//   setIsUploading: React.Dispatch<React.SetStateAction<boolean>>
//   uploadProgress: number
//   setUploadProgress: React.Dispatch<React.SetStateAction<number>>
//   fileUploadError: string | null
//   setFileUploadError: React.Dispatch<React.SetStateAction<string | null>>
//   userFriendlyError: string | null
//   setUserFriendlyError: React.Dispatch<React.SetStateAction<string | null>>
// }

// // Update the UploadingFile interface to remove uploadedBytes
// interface UploadingFile {
//   file: File
//   id: string
//   status: "pending" | "uploading" | "completed" | "error"
//   error?: string
// }

// export default function FileUpload({
//   selectedFiles,
//   setSelectedFiles,
//   onFilesUploaded,
//   isUploading,
//   setIsUploading,
//   uploadProgress,
//   setUploadProgress,
//   fileUploadError,
//   setFileUploadError,
//   userFriendlyError,
//   setUserFriendlyError,
// }: FileUploadProps) {
//   const [fileInfoOpen, setFileInfoOpen] = useState(false)
//   const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([])
//   const [currentlyUploadingFile, setCurrentlyUploadingFile] = useState<string | null>(null)

//   const acceptedFileTypes = {
//     // Archives
//     "application/zip": [".zip"],
//     "application/x-rar-compressed": [".rar"],
//     "application/gzip": [".tgz", ".tar.gz"],
//     "application/x-7z-compressed": [".7z"],
//     // Documents
//     "application/pdf": [".pdf"],
//     "application/msword": [".doc"],
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
//     "application/vnd.ms-excel": [".xls"],
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
//     "text/csv": [".csv"],
//     "text/plain": [".txt"],
//     // Images
//     "image/jpeg": [".jpg", ".jpeg"],
//     "image/png": [".png"],
//     "image/svg+xml": [".svg"],
//     "image/bmp": [".bmp"],
//     "image/gif": [".gif"],
//     // CAD/PCB files (these will be treated as application/octet-stream)
//     "application/octet-stream": [
//       ".sch",
//       ".schdoc",
//       ".brd",
//       ".pcb",
//       ".pcbdoc",
//       ".dsn",
//       ".prjpcb",
//       ".dxf",
//       ".dwg",
//       ".step",
//       ".stp",
//       ".iges",
//       ".igs",
//       ".gbr",
//       ".ger",
//       ".gbl",
//       ".gtl",
//       ".gbs",
//       ".gts",
//       ".gbo",
//       ".gto",
//       ".gm1",
//       ".gko",
//       ".drl",
//       ".xln",
//       ".ncl",
//       ".nsv",
//       ".pos",
//       ".bom",
//       ".fab",
//       ".asm",
//       ".xmlz",
//       ".sim",
//       ".net",
//       ".specctra",
//       ".cam",
//       ".job",
//       ".lbr",
//       ".prt",
//       ".hpgl",
//       ".asc",
//     ],
//   }

//   const onDrop = useCallback(
//     (acceptedFiles: File[], rejectedFiles: any[]) => {
//       setFileUploadError(null)

//       // Handle rejected files
//       if (rejectedFiles.length > 0) {
//         const rejectedNames = rejectedFiles.map((f) => f.file.name).join(", ")
//         setFileUploadError(`Some files were rejected: ${rejectedNames}`)
//       }

//       // Filter files by size (5GB limit)
//       const validFiles: File[] = []
//       const oversizedFiles: string[] = []

//       acceptedFiles.forEach((file) => {
//         if (file.size > 5 * 1024 * 1024 * 1024) {
//           // 5GB limit
//           oversizedFiles.push(`${file.name} (${(file.size / (1024 * 1024 * 1024)).toFixed(2)}GB)`)
//         } else {
//           validFiles.push(file)
//         }
//       })

//       if (oversizedFiles.length > 0) {
//         setFileUploadError(`Files exceed 5GB limit: ${oversizedFiles.join(", ")}`)
//       }

//       // Add valid files
//       setSelectedFiles((prev) => [...prev, ...validFiles])

//       // Update the onDrop callback to remove uploadedBytes initialization
//       const newUploadingFiles: UploadingFile[] = validFiles.map((file) => ({
//         file,
//         id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
//         status: "pending",
//       }))

//       setUploadingFiles((prev) => [...prev, ...newUploadingFiles])
//       setFileInfoOpen(true)
//     },
//     [setSelectedFiles, setFileUploadError],
//   )

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: acceptedFileTypes,
//     maxSize: 5 * 1024 * 1024 * 1024, // 5GB
//     multiple: true,
//   })

//   // Update uploadSingleFile function to remove progress tracking
//   const uploadSingleFile = async (uploadingFile: UploadingFile): Promise<any> => {
//     const { file, id } = uploadingFile

//     return new Promise((resolve, reject) => {
//       const formData = new FormData()
//       formData.append("files", file)

//       const xhr = new XMLHttpRequest()

//       console.log(`🚀 Starting upload for: ${file.name} (${file.size} bytes)`)
//       setCurrentlyUploadingFile(file.name)

//       // Set status to uploading
//       setUploadingFiles((prevFiles) => {
//         const updatedFiles = prevFiles.map((f) => (f.id === id ? { ...f, status: "uploading" as const } : f))
//         return updatedFiles
//       })

//       // Remove progress event listener - we don't need it anymore

//       // Handle successful upload
//       xhr.addEventListener("load", () => {
//         if (xhr.status >= 200 && xhr.status < 300) {
//           try {
//             const response = JSON.parse(xhr.responseText)
//             console.log(`✅ Upload completed for: ${file.name}`, response)
//             setCurrentlyUploadingFile(null)

//             setUploadingFiles((prevFiles) => {
//               const updatedFiles = prevFiles.map((f) => (f.id === id ? { ...f, status: "completed" } : f))
//               return updatedFiles
//             })

//             // Handle the response format from your backend
//             let fileData
//             if (response.data && Array.isArray(response.data)) {
//               fileData = response.data[0]
//             } else if (response.data) {
//               fileData = response.data
//             } else {
//               fileData = response
//             }

//             resolve({
//               id: fileData?.id || id,
//               filename: fileData?.filename || file.name,
//               originalname: file.name,
//               size: file.size,
//               mimetype: file.type,
//             })
//           } catch (error) {
//             console.error(`❌ Error parsing response for ${file.name}:`, error)
//             setCurrentlyUploadingFile(null)
//             setUploadingFiles((prev) =>
//               prev.map((f) => (f.id === id ? { ...f, status: "error", error: "Invalid server response" } : f)),
//             )
//             reject(new Error("Invalid server response"))
//           }
//         } else {
//           let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

//           if (xhr.status === 413) {
//             errorMessage = "File too large for server. Please contact support for files over 5GB."
//           } else if (xhr.status === 0) {
//             errorMessage = "Network error: Please check your internet connection or try again later."
//           } else if (xhr.status === 403) {
//             errorMessage = "Access denied. Please check server permissions."
//           } else if (xhr.status >= 500) {
//             errorMessage = "Server error. Please try again later or contact support."
//           }

//           console.error(`❌ Upload failed for ${file.name}:`, errorMessage)
//           setCurrentlyUploadingFile(null)
//           setUploadingFiles((prev) =>
//             prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)),
//           )
//           reject(new Error(errorMessage))
//         }
//       })

//       // Rest of error handlers remain the same...
//       xhr.addEventListener("error", () => {
//         const errorMessage = "Network error: Please check CORS settings and server configuration"
//         console.error(`❌ Network error for ${file.name}`)
//         setCurrentlyUploadingFile(null)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       xhr.addEventListener("timeout", () => {
//         const errorMessage = "Upload timed out - file may be too large or connection too slow"
//         console.error(`⏰ Timeout for ${file.name}`)
//         setCurrentlyUploadingFile(null)
//         setUploadingFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: errorMessage } : f)))
//         reject(new Error(errorMessage))
//       })

//       const timeoutMinutes = Math.max(10, Math.min(120, Math.ceil(file.size / (1024 * 1024 * 5))))
//       xhr.timeout = timeoutMinutes * 60 * 1000

//       xhr.open("POST", `${API_BASE_URL}/upload`)
//       xhr.setRequestHeader("Accept", "application/json")

//       console.log(`📤 Starting XMLHttpRequest for: ${file.name}`)
//       xhr.send(formData)
//     })
//   }

//   // Replace the handleUpload function with this improved version that calculates progress more accurately
//   const handleUpload = async () => {
//     const pendingFiles = uploadingFiles.filter((f) => f.status === "pending")

//     if (pendingFiles.length === 0) {
//       setUserFriendlyError("No files to upload")
//       return
//     }

//     console.log(`🎬 Starting upload process for ${pendingFiles.length} files`)
//     setIsUploading(true)
//     setFileUploadError(null)
//     setUserFriendlyError(null)

//     // Small delay to ensure UI updates before starting
//     await new Promise((resolve) => setTimeout(resolve, 50))

//     const successfulUploads: any[] = []
//     const failedUploads: string[] = []

//     try {
//       // Upload files one by one to avoid overwhelming the server
//       for (const file of pendingFiles) {
//         try {
//           setUserFriendlyError(`Uploading: ${file.file.name}`)
//           const result = await uploadSingleFile(file)
//           successfulUploads.push(result)
//           console.log(`✅ Successfully uploaded: ${file.file.name}`)
//         } catch (error) {
//           console.error(`❌ Failed to upload ${file.file.name}:`, error)
//           failedUploads.push(file.file.name)
//         }
//       }

//       if (successfulUploads.length > 0) {
//         onFilesUploaded(successfulUploads)
//         setUserFriendlyError(`Successfully uploaded ${successfulUploads.length} file(s)`)
//       }

//       if (failedUploads.length > 0) {
//         setFileUploadError(`Failed to upload: ${failedUploads.join(", ")}`)
//       }

//       console.log(`🏁 Upload process completed. Success: ${successfulUploads.length}, Failed: ${failedUploads.length}`)
//     } catch (error) {
//       console.error("Upload error:", error)
//       setFileUploadError("Upload failed. Please try again.")
//     } finally {
//       setIsUploading(false)
//       setCurrentlyUploadingFile(null)
//     }
//   }

//   // Remove file
//   const removeFile = (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile) {
//       // Remove from both arrays
//       setUploadingFiles((prev) => prev.filter((f) => f.id !== fileId))
//       setSelectedFiles((prev) => prev.filter((f) => f.name !== uploadingFile.file.name))
//     }
//   }

//   // Download file
//   const downloadFile = (uploadingFile: UploadingFile) => {
//     const url = URL.createObjectURL(uploadingFile.file)
//     const link = document.createElement("a")
//     link.href = url
//     link.download = uploadingFile.file.name
//     link.click()
//     URL.revokeObjectURL(url)
//   }

//   // Update retry function to remove progress/uploadedBytes reset
//   const retryUpload = async (fileId: string) => {
//     const uploadingFile = uploadingFiles.find((f) => f.id === fileId)
//     if (uploadingFile && uploadingFile.status === "error") {
//       try {
//         setUploadingFiles((prev) =>
//           prev.map((f) => (f.id === fileId ? { ...f, status: "pending", error: undefined } : f)),
//         )

//         const result = await uploadSingleFile(uploadingFile)
//         onFilesUploaded([result])
//         setUserFriendlyError(`Successfully uploaded ${uploadingFile.file.name}`)
//       } catch (error) {
//         console.error("Retry failed:", error)
//         setFileUploadError(`Retry failed for ${uploadingFile.file.name}`)
//       }
//     }
//   }

//   // Update getStatusIcon function
//   const getStatusIcon = (status: string, fileName: string) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle className="h-4 w-4 text-green-500" />
//       case "error":
//         return <AlertCircle className="h-4 w-4 text-red-500" />
//       case "uploading":
//         return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
//       default:
//         return <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
//     }
//   }

//   // Count files by status
//   const pendingCount = uploadingFiles.filter((f) => f.status === "pending").length
//   const uploadingCount = uploadingFiles.filter((f) => f.status === "uploading").length
//   const completedCount = uploadingFiles.filter((f) => f.status === "completed").length
//   const errorCount = uploadingFiles.filter((f) => f.status === "error").length

//   return (
//     <div className="space-y-4">
//       <div className="relative">
//         <Label className="block mb-2 text-sm font-medium text-gray-700">Upload Files (Up to 5GB each)</Label>

//         {/* Dropzone */}
//         <div
//           {...getRootProps()}
//           className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
//             isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
//           }`}
//         >
//           <input {...getInputProps()} />
//           <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
//           {isDragActive ? (
//             <p className="text-blue-600">Drop the files here...</p>
//           ) : (
//             <div>
//               <p className="text-gray-600 mb-1">Drag & drop files here, or click to select</p>
//               <p className="text-sm text-gray-500">Supports files up to 5GB each</p>
//             </div>
//           )}
//         </div>

//         {/* Upload button */}
//         {pendingCount > 0 && !isUploading && (
//           <div className="mt-4 flex justify-center">
//             <Button onClick={handleUpload} className="px-6 py-2 bg-green-600 text-white hover:bg-green-700">
//               Start Upload ({pendingCount} files)
//             </Button>
//           </div>
//         )}
//       </div>

//       <Accordion
//         type="single"
//         collapsible
//         className="w-full mt-4"
//         value={fileInfoOpen ? "file-info" : ""}
//         onValueChange={(value) => setFileInfoOpen(value === "file-info")}
//       >
//         <AccordionItem value="file-info">
//           <AccordionTrigger className="text-sm text-green-800 font-medium">
//             Accepted files and upload guidelines
//           </AccordionTrigger>
//           <AccordionContent>
//             <div className="border border-green-200 rounded-md p-4">
//               <p className="text-[12px] text-green-700 mb-2">
//                 Zip or rar format with BOM/P&P files; XLSX, DOC, CSV, PDF, TXT, CAD/CAM files
//               </p>

//               <div className="text-xs text-green-700 mb-3">
//                 <p className="font-medium mb-1">Supported formats:</p>
//                 <p className="break-words">
//                   [zip, rar, xls, xlsx, doc, docx, csv, pdf, txt, sch, schdoc, brd, pcb, pcbdoc, dsn, svg, prjpcb, dxf,
//                   dwg, step, stp, iges, igs, gbr, ger, gbl, gtl, gbs, gts, gbo, gto, gm1, gko, drl, xln, ncl, pos, bom,
//                   fab, asm, tgz, tar.gz, xmlz, sim, net, specctra, cam, job, lbr, prt, jpg, jpeg, png, hpgl, asc, svg]
//                 </p>
//               </div>

//               <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
//                 <li>Zip files within Zip files are not accepted and will be rejected</li>
//                 <li>Nested archives are limited to one level deep</li>
//                 <li>BOM and P&P files must be included within zip or rar archives</li>
//                 <li>For development mode, file uploads are simulated</li>
//                 <li>Maximum file size: 5GB per file</li>
//               </ul>
//             </div>
//           </AccordionContent>
//         </AccordionItem>
//       </Accordion>

//       {fileUploadError && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{fileUploadError}</span>
//         </div>
//       )}

//       {userFriendlyError && (
//         <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative" role="alert">
//           <span className="block sm:inline">{userFriendlyError}</span>
//         </div>
//       )}

//       {isUploading && (
//         <div className="mt-4 bg-blue-50 p-4 rounded-md border border-blue-100">
//           <div className="flex items-center justify-between mb-2">
//             <div className="flex items-center">
//               <Loader2 className="h-5 w-5 text-blue-600 animate-spin mr-2" />
//               <span className="text-sm font-medium text-blue-700">
//                 {currentlyUploadingFile ? `Uploading: ${currentlyUploadingFile}` : "Uploading Files..."}
//               </span>
//             </div>
//             <span className="text-xs font-medium text-blue-700">
//               {completedCount} of {uploadingFiles.length} completed
//             </span>
//           </div>

//           <div className="flex flex-wrap gap-2 mt-3">
//             {pendingCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                 {pendingCount} pending
//               </span>
//             )}
//             {uploadingCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                 <Loader2 className="h-3 w-3 mr-1 animate-spin" />
//                 {uploadingCount} uploading
//               </span>
//             )}
//             {completedCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                 <CheckCircle className="h-3 w-3 mr-1" />
//                 {completedCount} completed
//               </span>
//             )}
//             {errorCount > 0 && (
//               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
//                 <AlertCircle className="h-3 w-3 mr-1" />
//                 {errorCount} failed
//               </span>
//             )}
//           </div>

//           <p className="text-xs text-gray-600 mt-3">
//             Large files may take several minutes to upload. Please keep this window open until the upload completes.
//           </p>
//         </div>
//       )}

//       {uploadingFiles.length > 0 && (
//         <div className="mt-4">
//           <h4 className="text-sm font-medium mb-2">Files ({uploadingFiles.length}):</h4>
//           <ul className="space-y-3 max-h-80 overflow-y-auto">
//             {uploadingFiles.map((uploadingFile) => (
//               <li
//                 key={uploadingFile.id}
//                 className={`flex items-center justify-between text-sm p-3 rounded border ${
//                   uploadingFile.status === "uploading"
//                     ? "bg-blue-50 border-blue-200"
//                     : uploadingFile.status === "completed"
//                       ? "bg-green-50 border-green-200"
//                       : uploadingFile.status === "error"
//                         ? "bg-red-50 border-red-200"
//                         : "bg-gray-50 border-gray-200"
//                 }`}
//               >
//                 <div className="flex items-center space-x-3 flex-grow">
//                   {getStatusIcon(uploadingFile.status, uploadingFile.file.name)}
//                   <div className="flex-grow">
//                     <div className="flex items-center justify-between">
//                       <span className="truncate font-medium">{uploadingFile.file.name}</span>
//                       <span className="text-xs text-gray-500 ml-2">
//                         {uploadingFile.file.size >= 1024 * 1024 * 1024
//                           ? `${(uploadingFile.file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
//                           : `${(uploadingFile.file.size / (1024 * 1024)).toFixed(2)} MB`}
//                       </span>
//                     </div>

//                     {/* Update the file list rendering to remove progress bars */}
//                     {uploadingFile.status === "uploading" && (
//                       <div className="mt-1 text-xs text-blue-600 flex items-center">
//                         <Loader2 className="h-3 w-3 mr-1 animate-spin" />
//                         Uploading...
//                       </div>
//                     )}

//                     {uploadingFile.status === "completed" && (
//                       <div className="mt-1 text-xs text-green-600 flex items-center">
//                         <CheckCircle className="h-3 w-3 mr-1" />
//                         Upload complete
//                       </div>
//                     )}

//                     {uploadingFile.status === "error" && uploadingFile.error && (
//                       <div className="mt-1 text-xs text-red-500 flex items-center">
//                         <AlertCircle className="h-3 w-3 mr-1" />
//                         {uploadingFile.error}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-2 ml-4">
//                   {uploadingFile.status === "error" && (
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       onClick={() => retryUpload(uploadingFile.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       Retry
//                     </Button>
//                   )}

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => downloadFile(uploadingFile)}
//                     className="h-8 w-8"
//                   >
//                     <FaDownload size={14} />
//                     <span className="sr-only">Download</span>
//                   </Button>

//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     onClick={() => removeFile(uploadingFile.id)}
//                     className="h-8 w-8 text-red-500 hover:text-red-700"
//                     disabled={uploadingFile.status === "uploading"}
//                   >
//                     <X className="h-4 w-4" />
//                     <span className="sr-only">Remove</span>
//                   </Button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   )
// }







"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Phone, Mail, CheckCircle } from "lucide-react"
import convert from "convert-units"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import PublicLayout from "@/components/layout/PublicLayout"
import FileUpload from "@/components/request-form/file-upload"

// UPDATED: Use local development server
const API_BASE_URL = "https://server.networkpcb.com"

interface ServiceType {
  id: string
  name: string
}

interface RFQSpecification {
  allowedUnits?: string[]
  units?: any
  id: string
  name: string
  slug?: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId?: string | null
  createdAt?: string
  updatedAt?: string
  unit?: string[] | string | null
  partNumber?: string | null
  layers?: string | null
  options?: string | null
  suggestions?: string[]
  value: string | number | boolean
  allowCustom?: boolean
  selectedUnits?: string[]
  priority?: number
  specificationGroupId?: string
  specificationGroupName?: string
  hasDimension?: boolean
  parentId?: string
  hasSubSpecification?: boolean
  subSpecifications?: RFQSpecification[]
  level?: number
}

interface RFQ {
  id?: string
  title?: string
  name?: string
  company?: string
  mobile?: string
  email?: string
  address?: string
  description?: string
  quantity?: string
  leadTime?: string
  status?: "PENDING" | "APPROVED" | "REJECTED" | "CREATED"
  services?: ServiceType[]
  rfqSpecifications: RFQSpecification[]
  [key: string]: any
  projectName?: string
  newsletter?: boolean
  createdAt?: string
  files?: {
    id: string
    filename: string
    originalname: string
    mimetype: string
    size: number
  }[]
  customerId?: string | null
  updatedAt?: string
  deletedAt?: string | null
  createdBy?: string | null
  isArchived?: boolean
}

export default function RFQForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formErrors, setFormErrors] = useState<{
    [key: string]: string
  }>({})
  const [rfq, setRfq] = useState<RFQ>({
    id: "",
    name: "",
    customerId: null,
    createdAt: "",
    projectName: "",
    company: "",
    mobile: "",
    email: "",
    address: "",
    description: "",
    quantity: "",
    updatedAt: "",
    deletedAt: null,
    createdBy: null,
    status: "PENDING",
    isArchived: false,
    services: [],
    rfqSpecifications: [],
    files: [],
    newsletter: false,
  })
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const [userFriendlyError, setUserFriendlyError] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState<boolean>(false)

  const [terms, setTerms] = useState(false)
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])

  const [customInputStates, setCustomInputStates] = useState<
    Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }>
  >({})
  const [initialSpecifications, setInitialSpecifications] = useState<RFQSpecification[]>([])
  const [fileUploadError, setFileUploadError] = useState<string | null>(null)
  const [uploadedFileIds, setUploadedFileIds] = useState<{ id: string }[]>([])

  const router = useRouter()

  // Reset form function
  const resetForm = () => {
    setRfq({
      id: "",
      name: "",
      customerId: null,
      createdAt: "",
      projectName: "",
      company: "",
      mobile: "",
      email: "",
      address: "",
      description: "",
      quantity: "",
      updatedAt: "",
      deletedAt: null,
      createdBy: null,
      status: "PENDING",
      isArchived: false,
      services: [],
      rfqSpecifications: initialSpecifications.length > 0 ? JSON.parse(JSON.stringify(initialSpecifications)) : [],
      files: [],
      newsletter: false,
    })
    setTerms(false)
    setSelectedFiles([])
    setCustomInputStates({})
    setFormErrors({})
    setSubmissionError(null)
    setUserFriendlyError(null)
    setIsSubmitted(false)
    setIsSubmitting(false)
    setError(null)
    setIsUploading(false)
    setFileUploadError(null)
    setUploadedFileIds([])
  }

  // Initialize state for specifications
  useEffect(() => {
    const initializeSpecStates = (specs: RFQSpecification[]) => {
      const newStates: Record<string, { showCustomInput: boolean; customValue: string; selectedUnit?: string }> = {}

      specs.forEach((spec) => {
        newStates[spec.id] = {
          showCustomInput: false,
          customValue: "",
          selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
        }

        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          spec.subSpecifications.forEach((subSpec) => {
            newStates[subSpec.id] = {
              showCustomInput: false,
              customValue: "",
              selectedUnit: subSpec.selectedUnits && subSpec.selectedUnits.length > 0 ? subSpec.selectedUnits[0] : "MM",
            }

            if (subSpec.subSpecifications && subSpec.subSpecifications.length > 0) {
              initializeSpecStates(subSpec.subSpecifications)
            }
          })
        }
      })

      setCustomInputStates((prev) => ({
        ...prev,
        ...newStates,
      }))
    }

    if (rfq.rfqSpecifications.length > 0) {
      initializeSpecStates(rfq.rfqSpecifications)
    }
  }, [rfq.rfqSpecifications])

  // Parse dimensions function
  const parseDimensions = (value: string) => {
    if (!value || typeof value !== "string") return { isDimension: false, value: 0 }

    const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)

    if (dimensionMatch) {
      return {
        isDimension: true,
        width: Number.parseFloat(dimensionMatch[1]),
        height: Number.parseFloat(dimensionMatch[2]),
      }
    }

    return {
      isDimension: false,
      value: isNaN(Number(value)) ? 0 : Number(value),
    }
  }

  // Convert unit function
  const convertUnit = (value: number, fromUnit: string, toUnit: string): string => {
    try {
      const unitMap: Record<string, string> = {
        MM: "mm",
        CM: "cm",
        INCH: "in",
      }

      const result = convert(value)
        .from((unitMap[fromUnit] as convert.Unit) || "mm")
        .to((unitMap[toUnit] as convert.Unit) || "mm")
      return result.toFixed(2)
    } catch (error) {
      console.error("Error converting units:", error)
      return "0.00"
    }
  }

  // Generate conversion text
  const generateConversionText = (value: string, selectedUnit: string) => {
    const dimensions = parseDimensions(value)

    if (dimensions.isDimension) {
      const { width, height } = dimensions
      return (
        <ul className="space-y-1">
          {selectedUnit === "MM" && (
            <>
              <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "CM")} × ${convertUnit(height || 0, "MM", "CM")} cm`}</li>
              <li>{`${width} × ${height} mm = ${convertUnit(width || 0, "MM", "INCH")} × ${convertUnit(height || 0, "MM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "CM" && (
            <>
              <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "MM")} × ${convertUnit(height || 0, "CM", "MM")} mm`}</li>
              <li>{`${width} × ${height} cm = ${convertUnit(width || 0, "CM", "INCH")} × ${convertUnit(height || 0, "CM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "INCH" && (
            <>
              <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "MM")} × ${convertUnit(height || 0, "INCH", "MM")} mm`}</li>
              <li>{`${width} × ${height} inches = ${convertUnit(width || 0, "INCH", "CM")} × ${convertUnit(height || 0, "INCH", "CM")} cm`}</li>
            </>
          )}
        </ul>
      )
    } else {
      const numValue = Number(value)
      return (
        <ul className="space-y-1">
          {selectedUnit === "MM" && (
            <>
              <li>{`${value} mm = ${convertUnit(numValue, "MM", "CM")} cm`}</li>
              <li>{`${value} mm = ${convertUnit(numValue, "MM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "CM" && (
            <>
              <li>{`${value} cm = ${convertUnit(numValue, "CM", "MM")} mm`}</li>
              <li>{`${value} cm = ${convertUnit(numValue, "CM", "INCH")} inches`}</li>
            </>
          )}
          {selectedUnit === "INCH" && (
            <>
              <li>{`${value} inches = ${convertUnit(numValue, "INCH", "MM")} mm`}</li>
              <li>{`${value} inches = ${convertUnit(numValue, "INCH", "CM")} cm`}</li>
            </>
          )}
        </ul>
      )
    }
  }

  // Validate number or dimension
  const isValidNumberOrDimension = (value: string): boolean => {
    if (!value || value.trim() === "") return false

    const dimensionMatch = value.match(/^\s*(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*(\d+(?:\.\d+)?)\s*$/i)
    if (dimensionMatch) return true

    const numValue = Number(value)
    return !isNaN(numValue)
  }

  // API fetch helper with better error handling
  const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
    try {
      const url = `${API_BASE_URL}${endpoint}`
      console.log(`🌐 Making API request to: ${url}`)

      const response = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      })

      console.log(`📡 Response status: ${response.status}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`❌ API error: ${response.status} - ${errorText}`)
        throw new Error(`API error (${response.status}): ${errorText}`)
      }

      const data = await response.json()
      console.log(`✅ API response:`, data)
      return data
    } catch (error) {
      console.error("❌ API request failed:", error)

      if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
        throw new Error(
          `Network error: Cannot connect to server at ${API_BASE_URL}. Please check if the server is running.`,
        )
      }

      throw error
    }
  }

  // Fetch service types
  useEffect(() => {
    const fetchServiceTypes = async () => {
      try {
        const result = await fetchAPI("/service")
        if (Array.isArray(result.data)) {
          setServiceTypes(result.data)
        } else {
          console.log("Expected an array in 'data' but got:", result.data)
          setServiceTypes([])
        }
      } catch (error) {
        console.log("Error fetching service types:", error)
        setServiceTypes([])
        // Don't show error to user for optional data
      }
    }

    fetchServiceTypes()
  }, [])

  // Fetch available units
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const data = await fetchAPI("/specifications/units")
        if (Array.isArray(data.data) && data.data.length > 0) {
          setAvailableUnits(data.data)
        }
      } catch (error) {
        console.error("Error fetching units:", error)
        // Keep default units if fetch fails
      }
    }

    fetchUnits()
  }, [])

  // Fetch specifications
  useEffect(() => {
    const fetchSpecifications = async () => {
      try {
        const result = await fetchAPI("/specifications")

        if (Array.isArray(result.data)) {
          const activeSpecifications = result.data.filter((spec: RFQSpecification) => spec.isActive)
          const processedSpecs = processSpecifications(activeSpecifications)
          setInitialSpecifications(JSON.parse(JSON.stringify(processedSpecs)))
          setRfq((prev) => ({
            ...prev,
            rfqSpecifications: processedSpecs,
          }))
        } else {
          console.log("Expected an array in 'data' but got:", result.data)
          setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
        }
      } catch (error) {
        console.log("Error fetching specifications:", error)
        setRfq((prev) => ({ ...prev, rfqSpecifications: [] }))
        // Don't show error to user for optional data
      }
    }

    fetchSpecifications()
  }, [])

  // Reset upload progress when component mounts
  useEffect(() => {}, [])

  // Process specifications
  const processSpecifications = (specs: RFQSpecification[]): RFQSpecification[] => {
    const mappedSpecs = specs.map((spec: RFQSpecification) => {
      let selectedUnits: string[] = []
      if (spec.unit) {
        if (Array.isArray(spec.unit)) {
          selectedUnits = [...spec.unit]
        } else if (typeof spec.unit === "string") {
          selectedUnits = spec.unit.split(",")
        } else {
          selectedUnits = [String(spec.unit)]
        }
      }

      if (Array.isArray(spec.units) && spec.units.length > 0) {
        selectedUnits = [...spec.units]
      }

      if (spec.allowedUnits && Array.isArray(spec.allowedUnits) && spec.allowedUnits.length > 0) {
        selectedUnits = [...spec.allowedUnits]
      }

      return {
        ...spec,
        value: spec.type === "DROPDOWN" || spec.type === "SELECT" ? "" : spec.type === "CHECKBOX" ? false : "",
        suggestions: Array.isArray(spec.suggestions) ? spec.suggestions : [],
        selectedUnits,
        priority: spec.priority || 0,
        level: 0,
      }
    })

    const specMap = new Map<string, RFQSpecification>()
    mappedSpecs.forEach((spec) => {
      specMap.set(spec.id, spec)
    })

    const processSubSpecs = (specs: RFQSpecification[], level: number) => {
      specs.forEach((spec) => {
        spec.level = level

        if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
          spec.subSpecifications = spec.subSpecifications.map((subSpec) => {
            if (typeof subSpec === "string") {
              const fullSubSpec = specMap.get(subSpec)
              if (fullSubSpec) {
                return {
                  ...fullSubSpec,
                  level: level + 1,
                  value:
                    fullSubSpec.type === "DROPDOWN" || fullSubSpec.type === "SELECT"
                      ? ""
                      : fullSubSpec.type === "CHECKBOX"
                        ? false
                        : "",
                }
              }
              return {
                id: subSpec,
                name: subSpec,
                type: "TEXT",
                isRequired: false,
                isActive: true,
                value: "",
                level: level + 1,
              } as unknown as RFQSpecification
            }

            return {
              ...subSpec,
              level: level + 1,
              value:
                subSpec.type === "DROPDOWN" || subSpec.type === "SELECT"
                  ? ""
                  : subSpec.type === "CHECKBOX"
                    ? false
                    : "",
              suggestions: Array.isArray(subSpec.suggestions) ? subSpec.suggestions : [],
              selectedUnits: subSpec.allowedUnits || subSpec.selectedUnits || [],
            }
          })

          processSubSpecs(spec.subSpecifications, level + 1)
        }
      })
    }

    processSubSpecs(mappedSpecs, 0)

    const sortedSpecs = [...mappedSpecs].sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

      if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
        return priorityA - priorityB
      } else if (priorityA >= 1 && priorityA <= 4) {
        return -1
      } else if (priorityB >= 1 && priorityB <= 4) {
        return 1
      } else {
        return priorityA - priorityB
      }
    })

    return sortedSpecs
  }

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = e.target instanceof HTMLInputElement ? e.target.checked : undefined

    setRfq((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  // Handle checkbox change
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked, value } = event.target
    if (name === "terms") {
      setTerms(checked)
    } else if (name === "services") {
      setRfq((prev) => {
        const updatedServices = checked
          ? [...(prev.services || []), { id: value, name: "" }]
          : (prev.services || []).filter((service) => service.id !== value)
        return {
          ...prev,
          services: updatedServices,
        }
      })
    }
  }

  // Handle RFQ specification change
  const handleRFQSpecificationChange = (id: string, value: string | number | boolean) => {
    setRfq((prev) => {
      const updatedRfq = {
        ...prev,
        rfqSpecifications: updateSpecificationValue(prev.rfqSpecifications, id, value),
      }
      return updatedRfq
    })
  }

  // Update specification value
  const updateSpecificationValue = (
    specs: RFQSpecification[],
    id: string,
    value: string | number | boolean,
  ): RFQSpecification[] => {
    return specs.map((spec) => {
      if (spec.id === id) {
        return { ...spec, value }
      }

      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationValue(spec.subSpecifications, id, value),
        }
      }

      return spec
    })
  }

  // Update specification units
  const updateSpecificationUnits = (specs: RFQSpecification[], id: string, unit: string): RFQSpecification[] => {
    return specs.map((spec) => {
      if (spec.id === id) {
        return {
          ...spec,
          selectedUnits: [unit],
        }
      }

      if (spec.subSpecifications && spec.subSpecifications.length > 0) {
        return {
          ...spec,
          subSpecifications: updateSpecificationUnits(spec.subSpecifications, id, unit),
        }
      }

      return spec
    })
  }

  // Form validation
  const validateForm = (): boolean => {
    let valid = true
    const newFormErrors: { [key: string]: string } = {}

    if (!rfq.name) {
      newFormErrors.name = "Name is required."
      valid = false
    }
    if (!rfq.email) {
      newFormErrors.email = "Email is required."
      valid = false
    } else {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      if (!emailRegex.test(rfq.email)) {
        newFormErrors.email = "Please enter a valid email address."
        valid = false
      }
    }
    if (!terms) {
      newFormErrors.terms = "You must accept the Terms & Conditions to submit."
      valid = false
    }

    const validateSpecifications = (specs: RFQSpecification[]) => {
      specs.forEach((spec) => {
        if (spec.isRequired && (spec.value === "" || spec.value === false)) {
          newFormErrors[spec.id] = `${spec.name} is required.`
          valid = false
        }

        if (spec.subSpecifications && spec.subSpecifications.length > 0) {
          validateSpecifications(spec.subSpecifications)
        }
      })
    }

    validateSpecifications(rfq.rfqSpecifications)

    setFormErrors(newFormErrors)
    return valid
  }

  // Handle files uploaded callback
  const handleFilesUploaded = (uploadedFiles: { id: string }[]) => {
    setUploadedFileIds(uploadedFiles)
  }

  // Function to upload files with better error handling
  const uploadFiles = async (files: File[]): Promise<{ id: string }[]> => {
    if (files.length === 0) return []

    return new Promise((resolve, reject) => {
      const formData = new FormData()
      files.forEach((file) => {
        formData.append("files", file)
      })

      console.log(`📤 Uploading ${files.length} files to ${API_BASE_URL}/upload`)

      // Create a new XMLHttpRequest to track progress
      const xhr = new XMLHttpRequest()

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText)
            console.log(`✅ Upload successful:`, response)

            if (Array.isArray(response.data)) {
              resolve(response.data.map((file: any) => ({ id: file.id })))
            } else {
              console.error("Unexpected upload response:", response)
              reject(new Error("Failed to upload files: Unexpected server response"))
            }
          } catch (error) {
            console.error("Error parsing response:", error)
            reject(new Error("Invalid server response"))
          }
        } else {
          let errorMessage = `Upload failed: ${xhr.status} ${xhr.statusText}`

          if (xhr.status === 413) {
            errorMessage = "Files are too large for the server. Please try smaller files or contact support."
          } else if (xhr.status === 0) {
            errorMessage = "Network error: Cannot connect to upload server. Please check your connection."
          }

          reject(new Error(errorMessage))
        }
      }

      xhr.onerror = () => {
        reject(new Error("Network error: Cannot connect to upload server"))
      }

      xhr.open("POST", `${API_BASE_URL}/upload`)
      xhr.send(formData)
    })
  }

  // Handle form submission
  const handleSubmit = async () => {
    setSubmissionError(null)
    setUserFriendlyError(null)
    setFileUploadError(null)

    if (!validateForm()) {
      return
    }

    if (!terms) {
      setUserFriendlyError("You must agree to the terms and conditions.")
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      // First, upload files if any are selected
      let finalUploadedFiles: { id: string }[] = []

      if (selectedFiles.length > 0) {
        try {
          setUserFriendlyError("Uploading files. This may take a few moments...")
          setIsUploading(true) // Set uploading state to true

          // Small delay to ensure the UI updates with 0% before starting
          await new Promise((resolve) => setTimeout(resolve, 50))

          finalUploadedFiles = await uploadFiles(selectedFiles)

          if (!finalUploadedFiles.length && selectedFiles.length > 0) {
            throw new Error("No files were uploaded successfully")
          }
        } catch (error) {
          console.error("File upload error:", error)
          setUserFriendlyError(error instanceof Error ? error.message : "Failed to upload files")
          setIsSubmitting(false)
          setIsUploading(false) // Reset uploading state
          return
        } finally {
          setIsUploading(false) // Reset uploading state
        }
      }

      // Collect specifications
      const collectSpecifications = (specs: RFQSpecification[]): any[] => {
        let result: any[] = []

        specs.forEach((spec) => {
          if (spec.value === "" || spec.value === false) {
            return
          }

          let finalValue = spec.value
          if (spec.value === "custom" && customInputStates[spec.id]?.customValue) {
            finalValue = customInputStates[spec.id].customValue
          }

          const specData: any = {
            specId: spec.id,
            value: finalValue,
          }

          if (spec.unit && customInputStates[spec.id]?.selectedUnit) {
            specData.unit = customInputStates[spec.id].selectedUnit
          }

          result.push(specData)

          if (spec.subSpecifications && spec.subSpecifications.length > 0) {
            result = [...result, ...collectSpecifications(spec.subSpecifications)]
          }
        })

        return result
      }

      const rfqSpecs = collectSpecifications(rfq.rfqSpecifications)

      // Prepare the RFQ submission data
      const requestData = {
        name: rfq.name,
        projectName: rfq.projectName,
        company: rfq.company,
        mobile: rfq.mobile,
        email: rfq.email,
        address: rfq.address,
        description: rfq.description,
        quantity: rfq.quantity,
        services: rfq.services?.filter((service) => service && service.id).map((service) => ({ id: service.id })) || [],
        rfqSpecs: rfqSpecs,
        files: finalUploadedFiles, // Use the uploaded file data
        newsletter: rfq.newsletter,
      }

      console.log(`📤 Submitting RFQ to ${API_BASE_URL}/rfq`)

      // Submit the RFQ
      const responseData = await fetchAPI("/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      })

      if (responseData.data && typeof responseData.data === "object") {
        const submittedRfq = responseData.data
        setIsSubmitted(true)

        // Send notification (optional)
        try {
          await fetch(`${API_BASE_URL}/rfq/notifications`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              rfqId: submittedRfq.id,
            }),
          }).catch(() => {
            // Silently ignore notification errors
          })
        } catch (notificationError) {
          // Silently ignore notification errors
        }

        setRfq(submittedRfq)
      } else {
        console.error("Unexpected response data structure:", responseData)
        setUserFriendlyError("Unexpected response from the server. Please try again.")
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      let errorMessage = "Failed to submit RFQ form. Please try again later."

      if (error instanceof Error) {
        if (error.message.includes("Cannot connect")) {
          errorMessage = `Cannot connect to server. Please check if the server is running at ${API_BASE_URL}`
        } else if (error.message.includes("413")) {
          errorMessage = "The request is too large. Please try submitting with fewer files or contact support."
        } else if (error.message.includes("CORS")) {
          errorMessage = "Cross-origin request blocked. Please try again later or contact support."
        } else {
          errorMessage = error.message
        }
      }

      setUserFriendlyError(errorMessage)
      setIsSubmitting(false)
    }
  }

  // Prioritize layer options
  const prioritizeLayerOptions = (options: string[]): string[] => {
    const commonLayers = ["2", "4", "6", "8", "10", "12"]
    const isLayerDropdown = commonLayers.some((layer) => options.includes(layer))

    if (!isLayerDropdown) {
      return options
    }

    return [...options].sort((a, b) => {
      if (commonLayers.includes(a) && commonLayers.includes(b)) {
        return Number.parseInt(a) - Number.parseInt(b)
      } else if (commonLayers.includes(a)) {
        return -1
      } else if (commonLayers.includes(b)) {
        return 1
      } else {
        return options.indexOf(a) - options.indexOf(b)
      }
    })
  }

  // Render specification input
  function renderSpecificationInput(spec: RFQSpecification): React.ReactNode {
    const specState = customInputStates[spec.id] || {
      showCustomInput: false,
      customValue: "",
      selectedUnit: spec.selectedUnits && spec.selectedUnits.length > 0 ? spec.selectedUnits[0] : "MM",
    }

    const hasDimension = spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)

    const handleCustomValueChange = (value: string) => {
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), customValue: value },
      }))
      handleRFQSpecificationChange(spec.id, value)
    }

    const handleUnitChange = (unit: string) => {
      setCustomInputStates((prev) => ({
        ...prev,
        [spec.id]: { ...(prev[spec.id] || specState), selectedUnit: unit },
      }))

      setRfq((prev) => {
        const updatedSpecs = updateSpecificationUnits(prev.rfqSpecifications, spec.id, unit)
        return {
          ...prev,
          rfqSpecifications: updatedSpecs,
        }
      })

      if (!availableUnits.includes(unit)) {
        setAvailableUnits((prev) => [...prev, unit])
      }

      syncUnitsAcrossSpecifications(unit)
    }

    const syncUnitsAcrossSpecifications = (selectedUnit: string) => {
      setRfq((prev) => {
        const updatedSpecs = prev.rfqSpecifications.map((spec) => {
          if (spec.hasDimension || (spec.unit !== null && spec.unit !== undefined)) {
            const currentUnits = spec.selectedUnits || []
            if (!currentUnits.includes(selectedUnit)) {
              return {
                ...spec,
                selectedUnits: [...currentUnits, selectedUnit],
              }
            }
          }
          return spec
        })
        return {
          ...prev,
          rfqSpecifications: updatedSpecs,
        }
      })
    }

    const getSpecUnits = () => {
      return availableUnits.length > 0 ? availableUnits : ["MM", "CM", "INCH"]
    }

    const specUnits = getSpecUnits()

    switch (spec.type) {
      case "TEXT":
        if (hasDimension) {
          const isDimensionSpec =
            spec.name.toLowerCase().includes("size") ||
            spec.name.toLowerCase().includes("dimension") ||
            spec.name.toLowerCase().includes("board")

          if (isDimensionSpec) {
            return (
              <div>
                <div className="flex items-center space-x-2">
                  <Input
                    id={`spec-${spec.id}`}
                    value={spec.value as string}
                    onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
                    placeholder={`Enter ${spec.name} (e.g., 10 x 10)`}
                    className="flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
                  <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                    <p className="font-medium mb-1">Conversion:</p>
                    {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                  </div>
                )}
                {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
              </div>
            )
          } else {
            return (
              <div>
                <div className="flex items-center space-x-2">
                  <Input
                    id={`spec-${spec.id}`}
                    value={spec.value as string}
                    onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
                    placeholder={`Enter ${spec.name}`}
                    className="flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {spec.value && spec.value !== "" && isValidNumberOrDimension(String(spec.value)) && (
                  <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                    <p className="font-medium mb-1">Conversion:</p>
                    {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                  </div>
                )}
                {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
              </div>
            )
          }
        }

        return (
          <div>
            <Input
              id={`spec-${spec.id}`}
              value={spec.value as string}
              onChange={(e) => handleRFQSpecificationChange(spec.id, e.target.value)}
              placeholder={`Enter ${spec.name}`}
            />
            {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
          </div>
        )
      case "DROPDOWN":
      case "SELECT":
        let options: string[] = []
        try {
          if (spec.options) {
            options = JSON.parse(spec.options)
          } else if (spec.suggestions && Array.isArray(spec.suggestions)) {
            options = spec.suggestions
          }
        } catch (e) {
          console.error("Error parsing options for specification:", spec.id, e)
        }

        options = prioritizeLayerOptions(options)
        const allowCustom = spec.allowCustom !== undefined ? spec.allowCustom : true
        const isCustomSelected = spec.value === "custom"

        if (hasDimension) {
          return (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="flex-1">
                  <Select
                    value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
                    onValueChange={(value) => {
                      if (value === "custom") {
                        setCustomInputStates((prev) => ({
                          ...prev,
                          [spec.id]: {
                            ...(prev[spec.id] || {}),
                            showCustomInput: true,
                            customValue: "",
                          },
                        }))
                        handleRFQSpecificationChange(spec.id, "custom")
                      } else {
                        setCustomInputStates((prev) => ({
                          ...prev,
                          [spec.id]: {
                            ...(prev[spec.id] || {}),
                            showCustomInput: false,
                            customValue: "",
                          },
                        }))
                        handleRFQSpecificationChange(spec.id, value)
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${spec.name}`} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Select an option</SelectItem>
                      {options.map((option, index) => (
                        <SelectItem key={index} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                      {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
                    </SelectContent>
                  </Select>
                </div>
                <Select
                  value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                  onValueChange={handleUnitChange}
                >
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {specUnits.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {spec.value && spec.value !== "" && spec.value !== "default" && spec.value !== "custom" && (
                <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                  <p className="font-medium mb-1">Conversion:</p>
                  {generateConversionText(String(spec.value), specState.selectedUnit || "MM")}
                </div>
              )}

              {isCustomSelected && (
                <div className="mt-2 flex items-center space-x-2">
                  <Input
                    placeholder="Enter custom value"
                    value={specState.customValue || ""}
                    onChange={(e) => {
                      const newValue = e.target.value
                      setCustomInputStates((prev) => ({
                        ...prev,
                        [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                      }))
                    }}
                    className="border-green-300 focus:border-green-500 flex-1"
                  />
                  <Select
                    value={specState.selectedUnit || (specUnits.length > 0 ? specUnits[0] : "MM")}
                    onValueChange={handleUnitChange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {specUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
                <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                  <p className="font-medium mb-1">Conversion:</p>
                  {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
                </div>
              )}

              {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
            </div>
          )
        }

        return (
          <div className="space-y-2">
            <Select
              value={isCustomSelected ? "custom" : (spec.value as string) || "default"}
              onValueChange={(value) => {
                if (value === "custom") {
                  setCustomInputStates((prev) => ({
                    ...prev,
                    [spec.id]: {
                      ...(prev[spec.id] || {}),
                      showCustomInput: true,
                      customValue: "",
                    },
                  }))
                  handleRFQSpecificationChange(spec.id, "custom")
                } else {
                  setCustomInputStates((prev) => ({
                    ...prev,
                    [spec.id]: {
                      ...(prev[spec.id] || {}),
                      showCustomInput: false,
                      customValue: "",
                    },
                  }))
                  handleRFQSpecificationChange(spec.id, value)
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${spec.name}`} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Select an option</SelectItem>
                {options.map((option, index) => (
                  <SelectItem key={index} value={option}>
                    {option}
                  </SelectItem>
                ))}
                {allowCustom && <SelectItem value="custom">Other (specify)</SelectItem>}
              </SelectContent>
            </Select>
            {isCustomSelected && (
              <div className="mt-2">
                <Input
                  placeholder="Enter custom value"
                  value={specState.customValue || ""}
                  onChange={(e) => {
                    const newValue = e.target.value
                    setCustomInputStates((prev) => ({
                      ...prev,
                      [spec.id]: { ...(prev[spec.id] || specState), customValue: newValue },
                    }))
                  }}
                  className="border-green-300 focus:border-green-500"
                />
              </div>
            )}
            {isCustomSelected && specState.customValue && isValidNumberOrDimension(specState.customValue) && (
              <div className="mt-1 text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                <p className="font-medium mb-1">Conversion:</p>
                {generateConversionText(specState.customValue, specState.selectedUnit || "MM")}
              </div>
            )}
            {formErrors[spec.id] && <p className="text-red-500 text-xs">{formErrors[spec.id]}</p>}
          </div>
        )
      case "CHECKBOX":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={`spec-${spec.id}`}
              checked={spec.value as boolean}
              onCheckedChange={(checked) => handleRFQSpecificationChange(spec.id, checked)}
            />
            <Label htmlFor={`spec-${spec.id}`} className="text-sm">
              {spec.name}
            </Label>
            {formErrors[spec.id] && <p className="text-red-500 text-xs ml-2">{formErrors[spec.id]}</p>}
          </div>
        )
      default:
        return null
    }
  }

  // Render specification
  const renderSpecification = (spec: RFQSpecification) => {
    const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

    if (!hasSubSpecs) {
      return (
        <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[250px]">
              {spec.type === "CHECKBOX" ? (
                renderSpecificationInput(spec)
              ) : (
                <>
                  <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                    {spec.name}
                    {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(spec)}
                </>
              )}
            </div>
          </div>
        </div>
      )
    } else {
      return (
        <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[250px]">
              {spec.type === "CHECKBOX" ? (
                renderSpecificationInput(spec)
              ) : (
                <>
                  <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                    {spec.name}
                    {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(spec)}
                </>
              )}
            </div>
          </div>

          <div className="mt-3">
            {spec.subSpecifications?.map((subSpec) => (
              <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
                <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
                  {subSpec.name}
                  {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
                </Label>
                {renderSpecificationInput(subSpec)}
              </div>
            ))}
          </div>
        </div>
      )
    }
  }

  // Render all specifications
  const renderAllSpecifications = (specs: RFQSpecification[]) => {
    return specs.map((spec) => {
      const hasSubSpecs = spec.subSpecifications && spec.subSpecifications.length > 0

      if (!hasSubSpecs) {
        return (
          <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[250px]">
                {spec.type === "CHECKBOX" ? (
                  renderSpecificationInput(spec)
                ) : (
                  <>
                    <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                      {spec.name}
                      {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderSpecificationInput(spec)}
                  </>
                )}
              </div>
            </div>
          </div>
        )
      } else {
        return (
          <div key={spec.id} className="bg-white p-3 rounded-md shadow-sm">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[250px]">
                {spec.type === "CHECKBOX" ? (
                  renderSpecificationInput(spec)
                ) : (
                  <>
                    <Label htmlFor={`spec-${spec.id}`} className="font-medium text-sm mb-2 block">
                      {spec.name}
                      {spec.isRequired && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderSpecificationInput(spec)}
                  </>
                )}
              </div>
            </div>

            <div className="mt-3">
              {spec.subSpecifications?.map((subSpec) => (
                <div key={subSpec.id} className="bg-gray-50 p-3 rounded-md mb-2">
                  <Label htmlFor={`spec-${subSpec.id}`} className="font-medium text-sm mb-2 block">
                    {subSpec.name}
                    {subSpec.isRequired && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderSpecificationInput(subSpec)}
                </div>
              ))}
            </div>
          </div>
        )
      }
    })
  }

  // Sort specifications by priority
  function sortSpecifications(specs: RFQSpecification[]): RFQSpecification[] {
    return [...specs].sort((a, b) => {
      const priorityA = a.priority || 0
      const priorityB = b.priority || 0

      if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
        return priorityA - priorityB
      } else if (priorityA >= 1 && priorityA <= 4) {
        return -1
      } else if (priorityB >= 1 && priorityB <= 4) {
        return 1
      } else {
        return priorityA - priorityB
      }
    })
  }

  return (
    <PublicLayout>
      <div className="min-h-screen mt-24">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
          <div>
            <section className="w-full max-w-[1300px] mx-auto rounded-lg shadow-xl overflow-hidden mt-10 border border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 text-black">
                <h1 className="font-bold text-xl sm:text-2xl mb-4 sm:mb-0">Request for Quote</h1>
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm">(408) 943-8760</span>
                  </div>
                  <div className="flex items-center bg-white/20 rounded-full px-3 py-1">
                    <Mail className="h-4 w-4 mr-2" />
                    <a href="mailto:sales@networkpcb.com" className="hover:underline text-sm">
                      sales@networkpcb.com
                    </a>
                  </div>
                </div>
              </div>

              {!isSubmitted ? (
                <div className="p-4 sm:p-6">
                  <Card className="w-full p-2 sm:p-6 shadow-md border-t-green-700 border-t-2">
                    <CardContent className="p-4 sm:p-6">
                      {/* Development Mode Indicator */}
                      {process.env.NODE_ENV === "development" && (
                        <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
                          <p className="text-sm text-blue-800">
                            🔧 <strong>Development Mode:</strong> Using local server at {API_BASE_URL}
                          </p>
                        </div>
                      )}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          handleSubmit()
                        }}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">
                              Name <span className="text-red-600 ml-1 text-base">*</span>
                            </Label>
                            <Input
                              id="name"
                              name="name"
                              placeholder="Enter your name"
                              onChange={handleInputChange}
                              required
                              pattern="[A-Za-z ]+"
                              title="Please enter only alphabetic characters"
                            />
                            {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">
                              Email <span className="text-red-600 ml-1 text-base">*</span>
                            </Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="Enter your email"
                              onChange={handleInputChange}
                              required
                            />
                            {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company</Label>
                            <Input
                              id="company"
                              name="company"
                              placeholder="Enter your company name"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="mobile">Contact Number</Label>
                            <Input
                              id="mobile"
                              name="mobile"
                              type="tel"
                              placeholder="Enter your contact number"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                              id="address"
                              name="address"
                              placeholder="Enter your address"
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="projectName">Project Name</Label>
                          <Input
                            id="projectName"
                            name="projectName"
                            placeholder="Enter the project name"
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="quantity">Quantity</Label>
                          <Input
                            id="quantity"
                            name="quantity"
                            placeholder="Enter the quantity"
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="font-medium">Service Type (Check all that apply)</Label>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {serviceTypes && serviceTypes.length > 0 ? (
                              [0, 1, 2].map((columnIndex) => (
                                <div key={columnIndex} className="space-y-2">
                                  {serviceTypes.slice(columnIndex * 2, columnIndex * 2 + 2).map((type) => (
                                    <div key={type.id} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={type.id}
                                        name="services"
                                        value={type.id}
                                        checked={rfq.services?.some((service) => service.id === type.id) ?? false}
                                        onCheckedChange={(checked) => {
                                          handleCheckboxChange({
                                            target: { name: "services", checked: checked as boolean, value: type.id },
                                          } as React.ChangeEvent<HTMLInputElement>)
                                        }}
                                      />
                                      <Label htmlFor={type.id} className="text-sm">
                                        {type.name}
                                      </Label>
                                    </div>
                                  ))}
                                </div>
                              ))
                            ) : (
                              <p>No service types available</p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="specifications">
                              <AccordionTrigger className="font-medium">
                                Add Board Specifications (optional)
                              </AccordionTrigger>
                              <AccordionContent>
                                {rfq.rfqSpecifications.length > 0 ? (
                                  <div className="space-y-6">
                                    {/* Section 1: All Non-Checkbox Specifications */}
                                    <div className="">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {renderAllSpecifications(
                                          sortSpecifications(
                                            rfq.rfqSpecifications.filter(
                                              (spec) => !spec.parentId && spec.type !== "CHECKBOX",
                                            ),
                                          ),
                                        )}
                                      </div>
                                    </div>

                                    {/* Section 2: All Checkbox Specifications */}
                                    <div className="">
                                      <h3 className="text-sm font-medium mb-3">Additional Options</h3>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {sortSpecifications(
                                          rfq.rfqSpecifications.filter(
                                            (spec) => !spec.parentId && spec.type === "CHECKBOX",
                                          ),
                                        ).map((spec) => renderSpecification(spec))}
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-gray-500 py-2">No specifications available</p>
                                )}
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            name="description"
                            placeholder="Enter description "
                            rows={4}
                            onChange={handleInputChange}
                          />
                        </div>

                        <FileUpload
                          selectedFiles={selectedFiles}
                          setSelectedFiles={setSelectedFiles}
                          onFilesUploaded={handleFilesUploaded}
                          isUploading={isUploading}
                          setIsUploading={setIsUploading}
                          fileUploadError={fileUploadError}
                          setFileUploadError={setFileUploadError}
                          userFriendlyError={userFriendlyError}
                          setUserFriendlyError={setUserFriendlyError}
                        />

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="terms"
                            checked={terms}
                            onCheckedChange={(checked) => {
                              handleCheckboxChange({
                                target: { name: "terms", checked: checked as boolean },
                              } as React.ChangeEvent<HTMLInputElement>)
                            }}
                          />
                          <Label htmlFor="terms" className="text-sm">
                            I accept the{" "}
                            <a href="/terms-conditions" className="text-blue-600 underline">
                              Terms & Conditions
                            </a>
                          </Label>
                        </div>
                        {!terms && formErrors.terms && <p className="text-red-500 text-xs">{formErrors.terms}</p>}

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="newsletter"
                            checked={rfq.newsletter || false}
                            onCheckedChange={(checked) => {
                              setRfq((prev) => ({ ...prev, newsletter: checked as boolean }))
                            }}
                          />
                          <Label htmlFor="newsletter" className="text-sm">
                            Subscribe to NPCB Newsletter
                          </Label>
                        </div>

                        {userFriendlyError &&
                          !userFriendlyError.startsWith("Uploading") &&
                          !userFriendlyError.startsWith("Preparing") &&
                          !userFriendlyError.startsWith("Retrying") && (
                            <div
                              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                              role="alert"
                            >
                              <strong className="font-bold">Error: </strong>
                              <span className="block sm:inline">{userFriendlyError}</span>
                            </div>
                          )}

                        {submissionError && <div className="text-red-500 text-sm mb-4">{submissionError}</div>}

                        <div className="flex justify-center sm:justify-end">
                          <Button
                            type="submit"
                            className="w-full sm:w-auto px-8 bg-black text-white"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? "Submitting..." : "Submit RFQ"}
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="p-8 max-w-md mx-auto">
                  <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-t-green-500">
                    <div className="flex flex-col items-center text-center">
                      <div className="rounded-full bg-green-100 p-3 mb-4">
                        <CheckCircle className="text-green-500 h-12 w-12" />
                      </div>
                      <h2 className="text-2xl font-bold text-green-700 mb-2">Request Submitted Successfully!</h2>
                      <p className="text-gray-600 mb-6">
                        Thank you for your RFQ submission. Our team will review your request and get back to you
                        shortly.
                      </p>

                      <div className="bg-gray-50 w-full p-4 rounded-md mb-6 border border-gray-200">
                        <div className="text-left">
                          <p className="text-sm text-gray-500 mb-1">Reference Number:</p>
                          <p className="font-medium">{rfq.id || "RFQ-" + new Date().getTime()}</p>

                          <p className="text-sm text-gray-500 mt-3 mb-1">Submitted On:</p>
                          <p className="font-medium">{new Date().toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <Button onClick={() => resetForm()} variant="outline" className="flex-1">
                          Submit Another Request
                        </Button>
                        <Button onClick={() => router.push("/")} className="flex-1 bg-green-600 hover:bg-green-700">
                          Return to Home
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
