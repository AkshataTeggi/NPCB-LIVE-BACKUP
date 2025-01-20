// "use client";
// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// const EditRfqPage = () => {
//   const [rfq, setRfq] = useState<any>(null);
//   const [loading, setLoading] = useState<boolean>(true);
  
//   // Use the router for navigation and pathname for extracting params
//   const router = useRouter();
//   const id = router.asPath ? router.asPath.split("/").pop() || "" : "";
//   // Ensure useEffect is only called once and hooks remain in the same order
//   useEffect(() => {
//     if (!id) return; // Return early if no ID exists

//     const fetchRfqDetails = async () => {
//       try {
//         const response = await fetch(`https://server.networkpcb.com/rfq/public/${id}`);
//         const data = await response.json();
//         setRfq(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching RFQ:", error);
//         setLoading(false);
//       }
//     };

//     fetchRfqDetails();
//   }, [id]); // Depend on id to trigger the effect

//   if (loading) {
//     return <p>Loading RFQ...</p>;
//   }

//   if (!rfq) {
//     return <p>RFQ not found.</p>;
//   }

//   return (
//     <div className="container mt-64">
//       <h1>Edit RFQ</h1>
//       <form>
//         <div>
//           <label>Project Name:</label>
//           <input
//             type="text"
//             value={rfq.projectName}
//             onChange={(e) => setRfq({ ...rfq, projectName: e.target.value })}
//           />
//         </div>
//         <div>
//           <label>Name:</label>
//           <input
//             type="text"
//             value={rfq.name}
//             onChange={(e) => setRfq({ ...rfq, name: e.target.value })}
//           />
//         </div>
//         <div>
//           <label>Email:</label>
//           <input
//             type="email"
//             value={rfq.email}
//             onChange={(e) => setRfq({ ...rfq, email: e.target.value })}
//           />
//         </div>
//         {/* Add more fields as needed */}
//         <div>
//           <button type="submit">Save Changes</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EditRfqPage;



"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const EditRfqPage = () => {
  const [rfq, setRfq] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Use the router to get query params
  const router = useRouter();
  const { id } = router.query;   // Get the ID directly from the URL's query params
  
  console.log("Extracted ID from query:", id); // Debugging log for extracted ID
  
  useEffect(() => {
    if (!id) {
      console.log("No ID found, skipping data fetch"); // Debugging log when no ID is available
      return; // Return early if no ID exists
    }

    console.log("Fetching RFQ details for ID:", id); // Log when starting to fetch data

    const fetchRfqDetails = async () => {
      try {
        const response = await fetch(`https://server.networkpcb.com/rfq/public/${id}`);
        console.log("Response from API:", response); // Log the response object
        const data = await response.json();
        console.log("Fetched RFQ data:", data); // Log the fetched data
        setRfq(data); // Set the RFQ data
        setLoading(false); // Set loading to false after data is fetched
      } catch (error) {
        console.error("Error fetching RFQ:", error); // Log any errors
        setLoading(false); // Handle error and stop loading
      }
    };

    fetchRfqDetails();
  }, [id]); // Depend on id to trigger the effect

  if (loading) {
    console.log("Loading RFQ data..."); // Log that loading is in progress
    return <p>Loading RFQ...</p>;
  }

  if (!rfq) {
    console.log("No RFQ found for the given ID."); // Log when no data is found
    return <p>RFQ not found.</p>;
  }

  console.log("Displaying RFQ data:", rfq); // Log the RFQ data before rendering

  return (
    <div className="container mt-64">
      <h1>Edit RFQ</h1>
      <form>
        <div>
          <label>Project Name:</label>
          <input
            type="text"
            value={rfq.projectName || ""} // Ensure value fallback to empty string if undefined
            onChange={(e) => setRfq({ ...rfq, projectName: e.target.value })}
          />
        </div>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={rfq.name || ""} // Ensure value fallback to empty string if undefined
            onChange={(e) => setRfq({ ...rfq, name: e.target.value })}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={rfq.email || ""} // Ensure value fallback to empty string if undefined
            onChange={(e) => setRfq({ ...rfq, email: e.target.value })}
          />
        </div>
        {/* Add more fields as needed */}
        <div>
          <button type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  );
};

export default EditRfqPage;
