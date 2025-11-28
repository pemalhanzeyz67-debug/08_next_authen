"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    if (res.error) {
      const errorMessages = {
        "Invalid credentials": "Invalid email or password",
        "Email and password are required": "Please enter both email and password",
        "CredentialsSignin": "Invalid email or password",
      };
      setErrorMsg(errorMessages[res.error] || "An error occurred during login");
    } else {
      router.push(callbackUrl);
    }
  }

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{
          maxWidth: 400,
          width: "100%",
          background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)",
          color: "white",
        }}
      >
        <h2 className="text-center mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>Login</h2>

        {errorMsg && <p className="text-center text-danger">{errorMsg}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold"
            style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)", color: "white" }}
          >
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <Link href="/register" className="text-decoration-underline text-white">
            Go to Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg shadow" style={{ background: "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)" }}>
        <div className="container">
          <Link href="/" className="navbar-brand text-white fw-bold fs-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Dodeep
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><Link href="/" className="nav-link text-white">Home</Link></li>
              <li className="nav-item"><Link href="/login" className="nav-link active text-white">Login</Link></li>
              <li className="nav-item"><Link href="/register" className="nav-link text-white">Register</Link></li>
              <li className="nav-item"><Link href="/contact" className="nav-link text-white">Contact</Link></li>
              <li className="nav-item"><Link href="/tasks" className="nav-link text-white">Tasks</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <Suspense fallback={<div className="text-center my-5">Loading...</div>}>
        <LoginForm />
      </Suspense>

      <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto:wght@400;500&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet"/>
    </>
  );
}



