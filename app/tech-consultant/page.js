"use client";

import Link from "next/link";

export default function TechConsultantPage() {
  return (
    <div className="container my-5">
      <h1 className="fw-bold mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        Tech Consultant
      </h1>
      <p style={{ fontFamily: "'Roboto', sans-serif" }}>
        Digital Innovation Consulting Solutions. We help businesses implement innovative technology strategies.
      </p>
      <Link
        href="/"
        className="btn mt-3"
        style={{
          background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
          color: "white",
          fontFamily: "'Roboto Mono', monospace",
        }}
      >
        Go Back
      </Link>
    </div>
  );
}
