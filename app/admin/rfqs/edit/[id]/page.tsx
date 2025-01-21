"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

const EditRfqPage = () => {
  const [rfq, setRfq] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    if (!id) {
      console.log("No ID found in URL parameters.");
      return;
    }

    const fetchRfqDetails = async () => {
      console.log(`Fetching RFQ details for ID: ${id}`);
      try {
        const response = await fetch(`https://server.networkpcb.com/rfq/public/${id}`);
        const data = await response.json();

        if (!response.ok) {
          console.log("Failed to fetch RFQ details:", data.message);
          setLoading(false);
          return;
        }

        console.log("Fetched RFQ:", data); // Log the fetched data
        setRfq(data);
      } catch (error) {
        console.log("Error fetching RFQ details:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRfqDetails();
  }, [id]);


  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
  
    console.log("Payload being sent to the server:", rfq); // Debug payload
  
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/public/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rfq),
      });
  
      const responseData = await response.json();
      console.log("Response from the server:", responseData);
  
      if (!response.ok) {
        throw new Error(`Failed to save changes: ${responseData.message || response.statusText}`);
      }
  
      router.push("/rfqs");
    } catch (error) {
      console.log("Error saving RFQ:", error.message);
    } finally {
      setSaving(false);
    }
  };
  

  if (loading) {
    return <p>Loading RFQ...</p>;
  }

  if (!rfq) {
    return <p>RFQ not found.</p>;
  }

  return (
    <div className="container mt-64">
      <h1>Edit RFQ</h1>
      <form onSubmit={handleSave}>
        <div>
          <label>Project Name:</label>
          <input
            type="text"
            value={rfq.projectName || ""}
            onChange={(e) => setRfq({ ...rfq, projectName: e.target.value })}
          />
        </div>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={rfq.name || ""}
            onChange={(e) => setRfq({ ...rfq, name: e.target.value })}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={rfq.email || ""}
            onChange={(e) => setRfq({ ...rfq, email: e.target.value })}
          />
        </div>
        <div>
          <label>Service Type:</label>
          <input
            type="text"
            value={rfq.serviceType || ""}
            onChange={(e) => {
              console.log("Service Type updated:", e.target.value);
              setRfq({ ...rfq, serviceType: e.target.value });
            }}
          />
        </div>

        {/* Add more fields as needed */}
        <div>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditRfqPage;
