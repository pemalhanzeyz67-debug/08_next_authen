"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now we just simulate sending
    setStatus("Message sent successfully!");
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg shadow" style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)" }}>
        <div className="container">
          <Link href="/" className="navbar-brand text-white fw-bold fs-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>Dodeep</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><Link href="/" className="nav-link text-white">Home</Link></li>
              <li className="nav-item"><Link href="/login" className="nav-link text-white">Login</Link></li>
              <li className="nav-item"><Link href="/register" className="nav-link text-white">Register</Link></li>
              <li className="nav-item"><Link href="/contact" className="nav-link active text-white">Contact</Link></li>
              <li className="nav-item"><Link href="/tasks" className="nav-link text-white">Tasks</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contact Info & Form */}
      <div className="container my-5">
        <div className="row g-4">
          {/* Info */}
          <div className="col-lg-6">
            <div className="card p-4 rounded-4 shadow-lg" style={{ background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}>
              <h3 className="fw-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>Contact Us</h3>
              <p><strong>Address:</strong> 432/302 หมู่ที่ 4 ต.หลักหก อ.เมืองปทุมธานี จ.ปทุมธานี 12000</p>
              <p><strong>Tax ID:</strong> 0135561013016</p>
              <p><strong>Email:</strong> info@dodeep.co.th</p>
              <p><strong>Phone:</strong> +66 86578 1110, +66 81451 4558</p>
            </div>
          </div>

          {/* Form */}
          <div className="col-lg-6">
            <div className="card p-4 rounded-4 shadow-lg" style={{ background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}>
              <h3 className="fw-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>Send a Message</h3>
              {status && <p className="text-success">{status}</p>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" value={name} onChange={(e)=>setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" rows={4} value={message} onChange={(e)=>setMessage(e.target.value)} required></textarea>
                </div>
                <button type="submit" className="btn w-100 fw-semibold" style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto:wght@400;500&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet"/>
    </>
  );
}






