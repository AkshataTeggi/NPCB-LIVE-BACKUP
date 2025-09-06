
export interface Service {
    id: string
    name: string
    isActive: boolean
}

export interface ApiResponse {
    statusCode: number
    status: string
    timestamp: string
    version: {
        appVersion: string
        apiVersion: string
    }
    data: Service[]
    error: null | string
}