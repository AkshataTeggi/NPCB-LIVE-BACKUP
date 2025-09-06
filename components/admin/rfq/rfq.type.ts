//rfq/rfq.type.ts

export interface RFQ {
    id: string
    name: string
    email?: string
    company?: string
    status?: string
    createdAt: string
    rfqAttachment?: string
    files?: { id: string; originalname: string; filename: string }[]
    services?: { name: string }[]
    specification?: string
    description?: string
    rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
}

export interface SearchParams {
    toDate: any | undefined
    fromDate:any | undefined
    query: string | undefined
    service: string | undefined

}

export interface FilterToolbarParams {
    search: SearchParams;
    noOfRows: number;
    onSearchChange: (key: any, value: any) => void
    onNoOfRowsChange: (e: any) => void
    onFilterSubmit: (e: any) => void
    onReset: () =>  void
}