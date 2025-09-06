import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail } from "lucide-react"

export default function StatsCard({ title, valText, value, message }: any) {
  return (
    <Card className="overflow-hidden hover:shadow-lg relative">
      <div className="absolute inset-0 bg-gradient-to-br   opacity-50" />
      <CardHeader className="relative">
        <CardTitle className="flex items-center space-x-2 text-lg font-semibold text-gray-700">
          <Mail className="h-5 w-5 text-blue-500" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex items-baseline space-x-2">
          <p className="text-4xl font-bold text-blue-600">{value}</p>
          <p className="text-sm text-gray-500">{valText}</p>
        </div>
        <p className="mt-2 text-sm text-gray-600">{message}</p>
      </CardContent>
    </Card>
  )
}

