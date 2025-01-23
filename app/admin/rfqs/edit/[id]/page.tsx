"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

interface Rfq {
  projectName: string;
  name: string;
  email: string;
  serviceType: string;
  // Add other fields based on your API structure
}

const EditRfqPage = () => {
  const [rfq, setRfq] = useState<Rfq | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    if (!id) {
      setError("No ID found in URL parameters.");
      setLoading(false);
      return;
    }

    const fetchRfqDetails = async () => {
      try {
        const response = await fetch("https://server.networkpcb.com/rfq/public/${id})");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch RFQ details.");
        }

        setRfq(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRfqDetails();
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const response = await fetch("https://server.networkpcb.com/rfq/public/${id}", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rfq),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to save changes.");
      }

      router.push("/rfqs");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading RFQ...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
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
            onChange={(e) => setRfq({ ...rfq, serviceType: e.target.value })}
          />
        </div>
        {/* Add more fields as needed */}
        <div>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
};

export default EditRfqPage;