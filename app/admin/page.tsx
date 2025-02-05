import StatsCard from "@/components/admin/shared/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminDashboard() {
  return (
    <div className="py-5">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard title={'RFQ'} value={0} valText="Active RFQ's" message=" " />
        <StatsCard title={'Messages'} value={0} valText="New Messages" message=" " />
        <StatsCard title={'Services'} value={5} valText=" Servies Offered" message=" " />
      </div>
    </div>
  )
}

