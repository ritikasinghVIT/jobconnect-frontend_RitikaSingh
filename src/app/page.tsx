export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundImage: "url('https://images.unsplash.com/photo-1492724441997-5dc865305da7')",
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
          textAlign: "center",
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
          width: "400px",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>JobConnect</h1>
        <p style={{ marginBottom: "20px", color: "#555" }}>
          Frontend Job Portal Prototype
        </p>

        <a href="/login">
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </a>

        <p style={{ marginTop: "20px", fontSize: "12px" }}>
          Built using React & Next.js
        </p>
      </div>
    </main>
  );
}