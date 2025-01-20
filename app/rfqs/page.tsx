





// "use client";
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import  { useRouter } from "next/navigation";

// interface File {
//   filename: string;
// }

// interface Rfq {
//   id: string;
//   createdAt: string;
//   name: string;
//   email: string;
//   company: string;
//   mobile: string;
//   address: string;
//   description: string;
//   specification: string;
//   partNumber: string;
//   servicetype: string;
//   quantity: string;
//   status: string;
//   files: File[]; // Correctly typed as an array of objects with a 'filename' property
//   projectName: string;
// }

// const AdminDashboard = () => {
//   const [rfqs, setRfqs] = useState<Rfq[]>([]);
//   const [selectedRfq, setSelectedRfq] = useState<Rfq | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   // Fetch RFQs from the API
//   useEffect(() => {
//     const fetchRfqs = async () => {
//       try {
//         const response = await axios.get<Rfq[]>("https://server.networkpcb.com/rfq/public");
//         console.log(response.data); // Log the entire data to inspect the structure
//         const updatedRfqs = response.data.map((rfq) => ({
//           ...rfq,
//           files: rfq.files || [], // Ensure 'files' is an array
//         }));
//         setRfqs(updatedRfqs);
//         setLoading(false);
//       } catch (err: any) {
//         console.error("Error fetching data:", err);
//         setError("Error fetching data");
//         setLoading(false);
//       }
//     };

//     fetchRfqs();
//   }, []);



//   // Fetch details of a specific RFQ
//   const fetchRfqDetails = (id: string) => {
//     const router = useRouter(); // Use the router here
//     if (router) {
//       router.push('/edit/' + id);
//     } else {
//       console.error('Router is undefined');
//     }
//   };
//   // Handle Edit Form Submission
//   const handleEditSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!selectedRfq) return;

//     try {
//       const response = await axios.put(
//         `https://server.networkpcb.com/rfq/public/${selectedRfq.id}`,
//         {
//           projectName: selectedRfq.projectName,
//           name: selectedRfq.name,
//           email: selectedRfq.email,
//           company: selectedRfq.company,
//           address: selectedRfq.address,
//           description: selectedRfq.description,
//           quantity: selectedRfq.quantity,
//           partNumber: selectedRfq.partNumber,
//           servicetype: selectedRfq.servicetype,
//           status: selectedRfq.status,
//           files: selectedRfq.files, // Only update if files are changed
//         }
//       );
//       console.log(response.data); // Log response for debugging
//       alert("RFQ updated successfully");
//       setRfqs(rfqs.map((rfq) => (rfq.id === selectedRfq.id ? selectedRfq : rfq)));
//     } catch (error) {
//       console.error("Error updating RFQ:", error);
//       alert("Failed to update RFQ");
//     }
//   };

//   return (
//     <div className="container mb-10 mt-32">
//       <h1>Admin Dashboard</h1>
//       <h2>Submitted RFQs</h2>

//       {loading && <p>Loading RFQs...</p>}
//       {error && <p>{error}</p>}

//       {!loading && !error && (
//         <table border={1} style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr style={{ backgroundColor: "#f0f0f0" }}>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Project Name</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Created Date</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Company</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Service Type</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
//               <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rfqs.map((rfq) => (
//               <tr
//                 key={rfq.id}
//                 onClick={() => fetchRfqDetails(rfq.id)}
//                 style={{
//                   cursor: "pointer",
//                   backgroundColor: "#fafafa",
//                   transition: "background-color 0.3s ease",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e6e6e6")}
//                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fafafa")}
//               >
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.projectName}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.createdAt}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.name}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.email}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.company}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.servicetype}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.status}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd" }}>
//                   <button
//                     onClick={() => fetchRfqDetails(rfq.id)}
//                     style={{
//                       padding: "5px 10px",
//                       backgroundColor: "#4CAF50",
//                       color: "#fff",
//                       border: "none",
//                       borderRadius: "5px",
//                       cursor: "pointer",
//                     }}
//                   >
//                     Edit
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {selectedRfq && (
//         <div>
//           <h3>Edit RFQ Details</h3>
//           <form onSubmit={handleEditSubmit}>
//             <div>
//               <label>Project Name:</label>
//               <input
//                 type="text"
//                 value={selectedRfq.projectName}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, projectName: e.target.value })}
//               />
//             </div>
//             <div>
//               <label>Name:</label>
//               <input
//                 type="text"
//                 value={selectedRfq.name}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, name: e.target.value })}
//               />
//             </div>
//             <div>
//               <label>Email:</label>
//               <input
//                 type="email"
//                 value={selectedRfq.email}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, email: e.target.value })}
//               />
//             </div>
//             <div>
//               <label>Company:</label>
//               <input
//                 type="text"
//                 value={selectedRfq.company}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, company: e.target.value })}
//               />
//             </div>
//             <div>
//               <label>Address:</label>
//               <textarea
//                 value={selectedRfq.address}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, address: e.target.value })}
//               />
//             </div>
//             <div>
//               <label>Description:</label>
//               <textarea
//                 value={selectedRfq.description}
//                 onChange={(e) => setSelectedRfq({ ...selectedRfq, description: e.target.value })}
//               />
//             </div>
//             {/* Add additional fields as required */}
//             <div>
//               <button type="submit">Save Changes</button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;



















"use client"
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation"; // Ensure that useRouter is correctly imported

interface File {
  filename: string;
}

interface Rfq {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  mobile: string;
  address: string;
  description: string;
  specification: string;
  partNumber: string;
  servicetype: string;
  quantity: string;
  status: string;
  files: File[];
  projectName: string;
}

const AdminDashboard = () => {
  const [rfqs, setRfqs] = useState<Rfq[]>([]);
  const [selectedRfq, setSelectedRfq] = useState<Rfq | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter(); // Place `useRouter` hook directly in the component's body

  useEffect(() => {
    const fetchRfqs = async () => {
      try {
        const response = await axios.get<Rfq[]>("https://server.networkpcb.com/rfq/public");
        const updatedRfqs = response.data.map((rfq) => ({
          ...rfq,
          files: rfq.files || [],
        }));
        setRfqs(updatedRfqs);
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError("Error fetching data");
        setLoading(false);
      }
    };

    fetchRfqs();
  }, []);

  // Fetch details of a specific RFQ
  const fetchRfqDetails = (id: string) => {
    if (router) {
      router.push('/rfqs//edit/' + id); // Now `useRouter` is called at the top level
    } else {
      console.error('Router is undefined');
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRfq) return;

    try {
      const response = await axios.put(
        `https://server.networkpcb.com/rfq/public/${selectedRfq.id}`,
        {
          projectName: selectedRfq.projectName,
          name: selectedRfq.name,
          email: selectedRfq.email,
          company: selectedRfq.company,
          address: selectedRfq.address,
          description: selectedRfq.description,
          quantity: selectedRfq.quantity,
          partNumber: selectedRfq.partNumber,
          servicetype: selectedRfq.servicetype,
          status: selectedRfq.status,
          files: selectedRfq.files, // Only update if files are changed
        }
      );
      console.log(response.data); // Log response for debugging
      alert("RFQ updated successfully");
      setRfqs(rfqs.map((rfq) => (rfq.id === selectedRfq.id ? selectedRfq : rfq)));
    } catch (error) {
      console.error("Error updating RFQ:", error);
      alert("Failed to update RFQ");
    }
  };

  return (
    <div className="container mb-10 mt-32">
      <h1>Admin Dashboard</h1>
      <h2>Submitted RFQs</h2>

      {loading && <p>Loading RFQs...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <table border={1} style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Project Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Created Date</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Company</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Service Type</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rfqs.map((rfq) => (
              <tr
                key={rfq.id}
                onClick={() => fetchRfqDetails(rfq.id)}
                style={{
                  cursor: "pointer",
                  backgroundColor: "#fafafa",
                  transition: "background-color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e6e6e6")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fafafa")}
              >
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.projectName}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.createdAt}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.name}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.email}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.company}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.servicetype}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{rfq.status}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => fetchRfqDetails(rfq.id)}
                    style={{
                      padding: "5px 10px",
                      backgroundColor: "#4CAF50",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedRfq && (
        <div>
          <h3>Edit RFQ Details</h3>
          <form onSubmit={handleEditSubmit}>
            <div>
              <label>Project Name:</label>
              <input
                type="text"
                value={selectedRfq.projectName}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, projectName: e.target.value })}
              />
            </div>
            <div>
              <label>Name:</label>
              <input
                type="text"
                value={selectedRfq.name}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, name: e.target.value })}
              />
            </div>
            <div>
              <label>Email:</label>
              <input
                type="email"
                value={selectedRfq.email}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, email: e.target.value })}
              />
            </div>
            <div>
              <label>Company:</label>
              <input
                type="text"
                value={selectedRfq.company}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, company: e.target.value })}
              />
            </div>
            <div>
              <label>Address:</label>
              <textarea
                value={selectedRfq.address}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, address: e.target.value })}
              />
            </div>
            <div>
              <label>Description:</label>
              <textarea
                value={selectedRfq.description}
                onChange={(e) => setSelectedRfq({ ...selectedRfq, description: e.target.value })}
              />
            </div>
            {/* Add additional fields as required */}
            <div>
              <button type="submit">Save Changes</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
