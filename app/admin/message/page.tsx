// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   createdAt: string
// }

// async function getMessages(): Promise<Message[]> {
//   try {
//     const res = await fetch("https://server.networkpcb.com/contact/", {
//       cache: "no-store",
//     });

//     if (!res.ok) {
//       throw new Error(`Failed to fetch messages: ${res.status}`);
//     }

//     const responseData = await res.json();
//     console.log("API response:", responseData); // Debugging log

//     // Ensure the response has a 'data' array
//     if (responseData && responseData.data && Array.isArray(responseData.data)) {
//       return responseData.data.map((item) => ({
//         id: item.id || crypto.randomUUID(), // Ensure ID exists, else generate one
//         name: item.name || "No Name Provided",
//         email: item.email || "No Email Provided",
//         message: item.message || "No message available",
//         createdAt: item.createdAt || new Date().toISOString(),
//       }));
//     }

//     console.log("Unexpected API response format:", responseData);
//     return [];
//   } catch (error) {
//     console.error("Error fetching messages:", error);
//     return [];
//   }
// }



// export default async function AdminMessagesPage() {
//   const messages = await getMessages()

//   if (messages.length === 0) {
//     return (
//       <div className="container mx-auto py-10">
//         <h1 className="text-3xl font-bold mb-6">Admin Messages</h1>
//         <p>No messages found.</p>
//       </div>
//     )
//   }

//   return (
//     <div className="container mx-auto py-10">
//       <h1 className="text-3xl font-bold mb-6">Admin Messages</h1>
//       <div className="grid gap-6">
//         {messages.map((message) => (
//           <Card key={message.id}>
//             <CardHeader>
//               <CardTitle>{message.name}</CardTitle>
//               <CardDescription>{message.email}</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <p className="text-sm text-gray-500 mb-2">Sent on: {new Date(message.createdAt).toLocaleString()}</p>
//               <p>{message.message}</p>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }















// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   createdAt: string
// }

// async function getMessages(): Promise<Message[]> {
//   try {
//     const res = await fetch("https://server.networkpcb.com/contact/", {
//       cache: "no-store",
//     })

//     if (!res.ok) {
//       throw new Error(`Failed to fetch messages: ${res.status}`)
//     }

//     const responseData = await res.json()
//     console.log("API response:", responseData) // Debugging log

//     // Ensure the response has a 'data' array
//     if (responseData && responseData.data && Array.isArray(responseData.data)) {
//       return responseData.data.map((item: { id: any; name: any; email: any; message: any; createdAt: any }) => ({
//         id: item.id || crypto.randomUUID(), // Ensure ID exists, else generate one
//         name: item.name || "No Name Provided",
//         email: item.email || "No Email Provided",
//         message: item.message || "No message available",
//         createdAt: item.createdAt || new Date().toISOString(),
//       }))
//     }

//     console.log("Unexpected API response format:", responseData)
//     return []
//   } catch (error) {
//     console.error("Error fetching messages:", error)
//     return []
//   }
// }

// export default async function AdminMessagesPage() {
//   const messages = await getMessages()

//   return (
//     <div className=" mx-auto px-4 sm:px-6 py-6 sm:py-10 ">
//       <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Admin Messages</h1>
//       {messages.length === 0 ? (
//         <p className="text-lg">No messages found.</p>
//       ) : (
//         <div className="space-y-4 sm:space-y-6">
//           {messages.map((message) => (
//             <Card key={message.id}>
//               <CardHeader>
//                 <CardTitle className="text-lg sm:text-xl">{message.name}</CardTitle>
//                 <CardDescription className="text-sm break-all">{message.email}</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-xs sm:text-sm text-gray-500 mb-2">
//                   Sent on: {new Date(message.createdAt).toLocaleString()}
//                 </p>
//                 <p className="text-sm sm:text-base">{message.message}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }












import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Message {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

async function getMessages(): Promise<Message[]> {
  try {
    const res = await fetch("https://server.networkpcb.com/contact/", {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error(`Failed to fetch messages: ${res.status}`)
    }

    const responseData = await res.json()
    console.log("API response:", responseData) // Debugging log

    // Ensure the response has a 'data' array
    if (responseData && responseData.data && Array.isArray(responseData.data)) {
      return responseData.data.map((item: { id: any; name: any; email: any; message: any; createdAt: any }) => ({
        id: item.id || crypto.randomUUID(), // Ensure ID exists, else generate one
        name: item.name || "No Name Provided",
        email: item.email || "No Email Provided",
        message: item.message || "No message available",
        createdAt: item.createdAt || new Date().toISOString(),
      }))
    }

    console.log("Unexpected API response format:", responseData)
    return []
  } catch (error) {
    console.error("Error fetching messages:", error)
    return []
  }
}

export const dynamic = "force-dynamic"

export default async function AdminMessagesPage() {
  const messages = await getMessages()

  return (
    <div className="mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Admin Messages</h1>
      {messages.length === 0 ? (
        <p className="text-lg">No messages found.</p>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {messages.map((message) => (
            <Card key={message.id}>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">{message.name}</CardTitle>
                <CardDescription className="text-sm break-all">{message.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-gray-500 mb-2">
                  Sent on: {new Date(message.createdAt).toLocaleString()}
                </p>
                <p className="text-sm sm:text-base">{message.message}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

