


// "use client";
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// interface Rfq {
//   id: string;  // ID is a string, not a number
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
//   files: { filename: string }[]; // Ensure that this is correctly parsed
//   projectName: string; // Added projectName field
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
//         const response = await axios.get('https://server.networkpcb.com/rfq/public');
//         // Parse the 'files' field from the response
//         const updatedRfqs = response.data.map((rfq: Rfq) => ({
//           ...rfq,
//           files: JSON.parse(rfq.files || '[]'),  // Parse the 'files' field, default to empty array
//         }));
//         setRfqs(updatedRfqs);  // Set the updated RFQs
//         setLoading(false);
//       } catch (err: any) {
//         console.error('Error fetching data:', err);  // Debugging the error
//         setError('Error fetching data');
//         setLoading(false);
//       }
//     };

//     fetchRfqs();
//   }, []);

//   // Fetch details of a specific RFQ
//   const fetchRfqDetails = (id: string) => {  // Changed from number to string
//     const rfq = rfqs.find(rfq => rfq.id === id);
//     setSelectedRfq(rfq || null);
//   };

//   return (
//     <div className='container h-[650px] mt-32'>
//       <h1>Admin Dashboard</h1>
//       <h2>Submitted RFQs</h2>

//       {/* Loading and Error Handling */}
//       {loading && <p>Loading RFQs...</p>}
//       {error && <p>{error}</p>}

//       {/* RFQ Table */}
//       {!loading && !error && (
//         <table
//           border="1"
//           style={{
//             width: '100%',
//             borderCollapse: 'collapse',
//           }}
//         >
//           <thead>
//             <tr style={{ backgroundColor: '#f0f0f0' }}>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Project Name</th> {/* Added Project Name column */}
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Created Date</th>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Company</th>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Service Type</th>
//               <th style={{ padding: '10px', border: '1px solid #ddd' }}>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rfqs.map((rfq) => (
//               <tr
//                 key={rfq.id}
//                 onClick={() => fetchRfqDetails(rfq.id)}
//                 style={{
//                   cursor: 'pointer',
//                   backgroundColor: '#fafafa',
//                   transition: 'background-color 0.3s ease',
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e6e6e6')}
//                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fafafa')}
//               >
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.projectName}</td> {/* Added Project Name */}
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.createdAt}</td>
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.name}</td>
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.email}</td>
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.company}</td>
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.servicetype}</td>
//                 <td style={{ padding: '10px', border: '1px solid #ddd' }}>{rfq.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {/* Display selected RFQ details */}
//       {selectedRfq && (
//         <div>
//           <h3>RFQ Details</h3>
//           <p><strong>Project Name:</strong> {selectedRfq.projectName}</p> {/* Display Project Name */}
//           <p><strong>Name:</strong> {selectedRfq.name}</p>
//           <p><strong>Email:</strong> {selectedRfq.email}</p>
//           <p><strong>Company:</strong> {selectedRfq.company}</p>
//           <p><strong>Address:</strong> {selectedRfq.address}</p>
//           <p><strong>Description:</strong> {selectedRfq.description}</p>
//           <p><strong>Status:</strong> {selectedRfq.status}</p>
//           <p><strong>Quantity:</strong> {selectedRfq.quantity}</p>
//           <p><strong>Service Type:</strong> {selectedRfq.servicetype}</p>
//           <p><strong>Part Number:</strong> {selectedRfq.partNumber}</p>

//           {/* Display uploaded files */}
//           {selectedRfq.files.map((file, index) => (
//             <div key={index}>
//               <p><strong>File {index + 1}:</strong> {file.filename}</p>
//               <img
//                 src={`https://server.networkpcb.com/uploads/${file.filename}`} // URL for the uploaded file
//                 alt={`Uploaded file ${index + 1}`}
//                 style={{ width: '200px', height: 'auto' }}
//               />
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;
















"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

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
  files: File[]; // Correctly typed as an array of objects with a 'filename' property
  projectName: string;
}

const AdminDashboard = () => {
  const [rfqs, setRfqs] = useState<Rfq[]>([]);
  const [selectedRfq, setSelectedRfq] = useState<Rfq | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch RFQs from the API
  useEffect(() => {
    const fetchRfqs = async () => {
      try {
        const response = await axios.get<Rfq[]>("https://server.networkpcb.com/rfq/public");
        console.log(response.data); // Log the entire data to inspect the structure
        const updatedRfqs = response.data.map((rfq) => ({
          ...rfq,
          files: rfq.files || [], // Ensure 'files' is an array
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
    const rfq = rfqs.find((rfq) => rfq.id === id);
    setSelectedRfq(rfq || null);
  };

  return (
    <div className="container h-[650px] mt-32">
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
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedRfq && (
        <div>
          <h3>RFQ Details</h3>
          <p><strong>Project Name:</strong> {selectedRfq.projectName}</p>
          <p><strong>Name:</strong> {selectedRfq.name}</p>
          <p><strong>Email:</strong> {selectedRfq.email}</p>
          <p><strong>Company:</strong> {selectedRfq.company}</p>
          <p><strong>Address:</strong> {selectedRfq.address}</p>
          <p><strong>Description:</strong> {selectedRfq.description}</p>
          <p><strong>Status:</strong> {selectedRfq.status}</p>
          <p><strong>Quantity:</strong> {selectedRfq.quantity}</p>
          <p><strong>Service Type:</strong> {selectedRfq.servicetype}</p>
          <p><strong>Part Number:</strong> {selectedRfq.partNumber}</p>

          {selectedRfq.files.length > 0 ? (
            selectedRfq.files.map((file, index) => (
              <div key={index}>
                <p><strong>File {index + 1}:</strong> {file.filename}</p>
                <img
                  src={`https://server.networkpcb.com/uploads/${file.filename}`}
                  alt={`Uploaded file ${index + 1}`}
                  style={{ width: "200px", height: "auto" }}
                  onError={() => console.error(`Failed to load image: ${file.filename}`)}
                />
              </div>
            ))
          ) : (
            <p>No files uploaded for this RFQ.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
