import CustomerDetails from "@/components/admin/customer/customer-details"

export default function CustomerDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-6">
      <CustomerDetails customerId={params.id} />
    </div>
  )
}

