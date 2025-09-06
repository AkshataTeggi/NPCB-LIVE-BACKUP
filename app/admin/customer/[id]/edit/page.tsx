import CustomerEdit from "@/components/admin/customer/customer-edit"

export default function CustomerEditPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-6">
      <CustomerEdit customerId={params.id} />
    </div>
  )
}

