"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (!email || !role) {
      alert("Please enter email and select role");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({ email, role })
    );

    if (role === "EMPLOYER") {
      router.push("/employer");
    } else {
      router.push("/seeker");
    }
  };

  return (
  <main
  style={{
    minHeight: "100vh",
    backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  }}
>
    <div
  style={{
    width: "350px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  }}
>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        JobConnect Login
      </h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      >
        <option value="">Select Role</option>
        <option value="EMPLOYER">Employer</option>
        <option value="SEEKER">Job Seeker</option>
      </select>

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "#ffffff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
      <p style={{ textAlign: "center", marginTop: "15px", color: "#666" }}>
      Select a role to continue
</p>

    </div>
  </main>
);

}
