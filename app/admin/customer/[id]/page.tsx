// import CustomerDetails from "@/components/admin/customer/customer-details"


// export default function CustomerDetailsPage({ params }: { params: { id: string } }) {
//   return (
//     <div className="container mx-auto py-6">
//       <CustomerDetails customerId={params.id} />
//     </div>
//   )
// }



import CustomerDetails from "@/components/admin/customer/customer-details";

interface PageProps {
  params: {
    id: string;
  };
}

// Ensure this is a server component
export default async function Page({ params }: PageProps) {
  

  const { id } = params;

  return (
    <div className="container mx-auto py-6">
      <CustomerDetails customerId={id} />
    </div>
  );
}
