"use client";

import { useState, useEffect } from "react";

type Job = {
  id: string;
  title: string;
  pay: string;
  location: string;
};

type Application = {
  name: string;
  education: string;
  experience: string;
};

export default function EmployerPage() {
  const [title, setTitle] = useState("");
  const [pay, setPay] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedJobs = localStorage.getItem("jobs");
    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    }

    const storedApps = localStorage.getItem("applications");
    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handlePostJob = () => {
    if (!title || !pay || !location) {
      alert("Please fill all fields");
      return;
    }

    const newJob: Job = {
      id: Date.now().toString(),
      title,
      pay,
      location,
    };

    const updatedJobs = [...jobs, newJob];
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    setTitle("");
    setPay("");
    setLocation("");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1492724441997-5dc865305da7')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            float: "right",
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            padding: "6px 10px",
            borderRadius: "4px",
          }}
        >
          Logout
        </button>

        <p style={{ fontSize: "12px", color: "#555" }}>
          Logged in as: {user?.email}
        </p>

        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Employer Dashboard
        </h2>

        {/* JOB POSTING */}
        <h3>Post a New Job Listing</h3>

        <input
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          placeholder="Pay"
          value={pay}
          onChange={(e) => setPay(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button
          onClick={handlePostJob}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
          }}
        >
          Post Job
        </button>

        <hr style={{ margin: "30px 0" }} />

        {/* JOB LIST */}
        <h3>Posted Jobs</h3>

        {jobs.map((job) => (
          <div
            key={job.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h4>{job.title}</h4>
            <p>Pay: {job.pay}</p>
            <p>Location: {job.location}</p>
          </div>
        ))}

        <hr style={{ margin: "30px 0" }} />

        {/* APPLICATIONS SECTION */}
        <h3>Applications Received</h3>

        {applications.length === 0 && (
          <p>No applications yet.</p>
        )}

        {applications.map((app, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              backgroundColor: "#fff",
            }}
          >
            <p><strong>Name:</strong> {app.name}</p>
            <p><strong>Education:</strong> {app.education}</p>
            <p><strong>Experience:</strong> {app.experience}</p>
          </div>
        ))}

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "12px" }}>
          Frontend Prototype – No Backend Used
        </p>
      </div>
    </main>
  );
}