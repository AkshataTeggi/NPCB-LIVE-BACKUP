// import React from 'react'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

// type Props = {
//     limit: Number,
//     onSelect: (e: Number) => {} | void

// }

// const RowPerPage = ({ limit, onSelect }: Props) => {
//     return (
//         <Select
//             value={limit.toString()}
//             onValueChange={(value) => {

//                 onSelect(Number.parseInt(value))
//             }}
//         >
//             <SelectTrigger className="w-full sm:w-[120px]">
//                 <SelectValue placeholder="Items" />
//             </SelectTrigger>
//             <SelectContent>
//                 <SelectItem value="10">10</SelectItem>
//                 <SelectItem value="25">25</SelectItem>
//                 <SelectItem value="50">50</SelectItem>
//                 <SelectItem value="100">100</SelectItem>
//                 <SelectItem value="250">250</SelectItem>
//                 <SelectItem value="500">500</SelectItem>
//                 <SelectItem value="1000">1000</SelectItem>
//             </SelectContent>
//         </Select>
//     )
// }

// export default RowPerPage













"use client"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Props = {
  limit: number
  onSelect: (value: number) => void
}

const RowPerPage = ({ limit, onSelect }: Props) => {
  // Ensure the limit is one of the allowed values
  const currentLimit = [10, 25, 50, 100, 250, 500, 1000, 2000].includes(limit) ? limit : 10

  return (
    <div className="flex items-center space-x-2">
      <Select
        value={currentLimit.toString()}
        onValueChange={(value) => {
          onSelect(Number.parseInt(value))
        }}
      >
        <SelectTrigger className="w-[80px] h-8">
          <SelectValue placeholder="10" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10">10</SelectItem>
          <SelectItem value="25">25</SelectItem>
          <SelectItem value="50">50</SelectItem>
          <SelectItem value="100">100</SelectItem>
          <SelectItem value="250">250</SelectItem>
          <SelectItem value="500">500</SelectItem>
          <SelectItem value="1000">1000</SelectItem>
          <SelectItem value="2000">2000</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export default RowPerPage

