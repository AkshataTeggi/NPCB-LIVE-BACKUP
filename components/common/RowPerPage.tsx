import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

type Props = {
    limit: Number,
    onSelect: (e: Number) => {} | void

}

const RowPerPage = ({ limit, onSelect }: Props) => {
    return (
        <Select
            value={limit.toString()}
            onValueChange={(value) => {

                onSelect(Number.parseInt(value))
            }}
        >
            <SelectTrigger className="w-full sm:w-[120px]">
                <SelectValue placeholder="Items" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
                <SelectItem value="250">250</SelectItem>
                <SelectItem value="500">500</SelectItem>
                <SelectItem value="1000">1000</SelectItem>
            </SelectContent>
        </Select>
    )
}

export default RowPerPage