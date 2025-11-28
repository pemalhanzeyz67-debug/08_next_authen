"use client";

import Link from "next/link";

export default function SoftwareDevelopmentPage() {
  return (
    <div className="container my-5">
      <h1 className="fw-bold mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        Software Development
      </h1>
      <p style={{ fontFamily: "'Roboto', sans-serif" }}>
        Web & Mobile Application Solutions. We create high-quality, scalable applications tailored to your business needs.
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
