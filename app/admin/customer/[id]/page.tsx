

import CustomerDetails from "@/components/admin/customer/customer-details";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function Page({ params }: PageProps) {
  


  return (
    <div className="container mx-auto py-6">
      <CustomerDetails customerId={params.id} />
    </div>
  );
}
