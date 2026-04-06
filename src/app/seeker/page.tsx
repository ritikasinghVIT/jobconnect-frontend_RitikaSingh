"use client";

import { useEffect, useState } from "react";

type Job = {
  id: string;
  title: string;
  pay: string;
  location: string;
};

type Application = {
  jobId: string;
  experience: string;
};

export default function SeekerPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    const storedJobs = localStorage.getItem("jobs");
    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const storedApps = localStorage.getItem("applications");
    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    }
  }, []);

  const handleApply = (jobId: string) => {
    const experience = prompt("Enter your years of experience:");

    if (!experience) return;

    const newApp = { jobId, experience };

    const updatedApps = [...applications, newApp];
    setApplications(updatedApps);
    localStorage.setItem("applications", JSON.stringify(updatedApps));
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        <h2>Available Jobs</h2>
        <p style={{ fontSize: "13px", color: "#555" }}>
          Logged in as: {user?.email}
        </p>

        {jobs.length === 0 && (
          <p style={{ textAlign: "center", color: "#555" }}>
            No job listings available. Please check back later.
          </p>
        )}

        {jobs.map((job) => {
          const isApplied = applications.some(
            (app) => app.jobId === job.id
          );

          return (
            <div
              key={job.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "15px",
                backgroundColor: "#fff",
              }}
            >
              <h3>{job.title}</h3>
              <p>Pay: {job.pay}</p>
              <p>Location: {job.location}</p>

              {isApplied ? (
                <p style={{ color: "green" }}>
                  Applied (Experience submitted)
                </p>
              ) : (
                <button
                  onClick={() => {
                  window.location.href = "/apply";
                  }}
                  style={{
                    marginTop: "10px",
                    padding: "8px 12px",
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Apply Now
                </button>
              )}
            </div>
          );
        })}

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "12px",
          }}
        >
          Frontend Prototype – No Backend Used
        </p>
      </div>
    </main>
  );
}