// import { Button } from "@/components/ui/button"
// import { ChevronLeft, ChevronRight } from "lucide-react"

// interface PaginationProps {
//   currentPage: number
//   totalPages: number
//   onPageChange: (page: number) => void
// }

// export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
//   const pageNumbers = []
//   const maxVisiblePages = 5

//   let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
//   const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

//   if (endPage - startPage + 1 < maxVisiblePages) {
//     startPage = Math.max(1, endPage - maxVisiblePages + 1)
//   }

//   for (let i = startPage; i <= endPage; i++) {
//     pageNumbers.push(i)
//   }

//   return (
//     <div className="flex items-center justify-center space-x-2 mt-4">
//       <Button
//         variant="outline"
//         size="icon"
//         onClick={() => onPageChange(Math.max(1, currentPage - 1))}
//         disabled={currentPage === 1}
//       >
//         <ChevronLeft className="h-4 w-4" />
//       </Button>

//       {startPage > 1 && (
//         <>
//           <Button variant="outline" size="icon" onClick={() => onPageChange(1)}>
//             1
//           </Button>
//           {startPage > 2 && <span className="px-2">...</span>}
//         </>
//       )}

//       {pageNumbers.map((number) => (
//         <Button
//           key={number}
//           variant={currentPage === number ? "default" : "outline"}
//           size="icon"
//           onClick={() => onPageChange(number)}
//         >
//           {number}
//         </Button>
//       ))}

//       {endPage < totalPages && (
//         <>
//           {endPage < totalPages - 1 && <span className="px-2">...</span>}
//           <Button variant="outline" size="icon" onClick={() => onPageChange(totalPages)}>
//             {totalPages}
//           </Button>
//         </>
//       )}

//       <Button
//         variant="outline"
//         size="icon"
//         onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
//         disabled={currentPage === totalPages}
//       >
//         <ChevronRight className="h-4 w-4" />
//       </Button>
//     </div>
//   )
// }









import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {

  console.log(currentPage,totalPages)
  const maxVisiblePages = 5
  const pageNumbers: (number | string)[] = []

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  if (startPage > 1) {
    pageNumbers.push(1)
    if (startPage > 2) {
      pageNumbers.push("...")
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i)
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pageNumbers.push("...")
    }
    pageNumbers.push(totalPages)
  }

  return (
    <nav className="flex justify-center items-center space-x-2">
      <Button variant="outline" size="icon" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      {pageNumbers.map((number, index) =>
        number === "..." ? (
          <Button key={`ellipsis-${index}`} variant="outline" size="icon" disabled>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            key={number}
            variant={currentPage === number ? "default" : "outline"}
            size="icon"
            onClick={() => onPageChange(number as number)}
          >
            {number}
          </Button>
        ),
      )}
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  )
}

