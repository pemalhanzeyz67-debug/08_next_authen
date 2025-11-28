"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setErr("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) return setErr(data.message);

    setMsg("Account created successfully! Redirecting to Login...");
    setTimeout(() => router.push("/login"), 1000);
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg shadow" style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)" }}>
        <div className="container">
          <Link href="/" className="navbar-brand text-white fw-bold fs-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Dodeep
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><Link href="/" className="nav-link text-white">Home</Link></li>
              <li className="nav-item"><Link href="/login" className="nav-link text-white">Login</Link></li>
              <li className="nav-item"><Link href="/register" className="nav-link active text-white">Register</Link></li>
              <li className="nav-item"><Link href="/contact" className="nav-link text-white">Contact</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Register Form */}
      <div className="container my-5 d-flex justify-content-center">
        <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: 400, width: "100%", background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}>
          <h2 className="text-center mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>Register</h2>

          {msg && <p className="text-center text-success">{msg}</p>}
          {err && <p className="text-center text-danger">{err}</p>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn w-100 fw-semibold" style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}>
              Create Account
            </button>
          </form>
        </div>
      </div>

      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto:wght@400;500&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet"/>
    </>
  );
}



