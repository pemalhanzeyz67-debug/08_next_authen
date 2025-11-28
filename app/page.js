"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function HomePage() {
  const { data: session, status } = useSession();

  if (status === "loading")
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-light" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
      </div>
    );

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow"
        style={{
          background: "linear-gradient(90deg, #000000, #1F2B1F, #755745ff)",
        }}
      >
        <div className="container">
          <Link
            href="/"
            className="navbar-brand text-white fw-bold fs-4"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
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
              <li className="nav-item">
                <Link
                  href="/"
                  className="nav-link text-white active"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/login"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/register"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Register
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/contact"
                  className="nav-link text-white"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  Contact
                </Link>
              </li>

              {/* Only show Tasks if logged in */}
              {session && (
                <li className="nav-item">
                  <Link
                    href="/tasks"
                    className="nav-link text-white"
                    style={{ fontFamily: "'Roboto Mono', monospace" }}
                  >
                    Tasks
                  </Link>
                </li>
              )}

              {session && (
                <li className="nav-item ms-2">
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="btn text-white"
                    style={{
                      background:
                        "linear-gradient(90deg, #000000, #1F2B1F, #FF8C42)",
                      fontFamily: "'Roboto Mono', monospace",
                    }}
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Welcome Section */}
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center text-white"
        style={{
          height: "50vh",
          background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)",
        }}
      >
        <h1
          className="display-4 fw-bold mb-3"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Welcome to Dodeep
        </h1>
        <p
          className="lead fw-semibold"
          style={{ fontFamily: "'Roboto', sans-serif" }}
        >
          We Provide Digital Innovative Solutions
        </p>
      </section>

      {/* Login/Register Cards */}
      <main className="container my-5 d-flex flex-column gap-4 align-items-center">
        {/* Login Card */}
        <div
          className="card shadow-lg p-4 rounded-4 text-center"
          style={{
            maxWidth: 400,
            width: "100%",
            background: "linear-gradient(135deg, #000000, #2C3E2C)",
            color: "white",
          }}
        >
          <h5
            className="card-title mb-3 fw-bold"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Login
          </h5>
          {session ? (
            <p className="text-light" style={{ fontFamily: "'Roboto', sans-serif" }}>
              You are already logged in
            </p>
          ) : (
            <Link
              href="/login"
              className="btn w-100 fw-semibold"
              style={{
                background: "linear-gradient(90deg, #000000, #2C3E2C)",
                color: "white",
                fontFamily: "'Roboto Mono', monospace",
              }}
            >
              Go to Login
            </Link>
          )}
        </div>

        {/* Register Card */}
        <div
          className="card shadow-lg p-4 rounded-4 text-center"
          style={{
            maxWidth: 400,
            width: "100%",
            background: "linear-gradient(135deg, #1F2B1F, #FF8C42)",
            color: "white",
          }}
        >
          <h5
            className="card-title mb-3 fw-bold"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Register
          </h5>
          {session ? (
            <p className="text-light" style={{ fontFamily: "'Roboto', sans-serif" }}>
              You are already logged in
            </p>
          ) : (
            <Link
              href="/register"
              className="btn w-100 fw-semibold"
              style={{
                background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
                color: "white",
                fontFamily: "'Roboto Mono', monospace",
              }}
            >
              Go to Register
            </Link>
          )}
        </div>

        {/* Technical Sections */}
        <div className="row mt-5 g-4 w-100">
          <div className="col-lg-4 col-md-6">
            <div
              className="card h-100 text-center p-4 rounded-4 shadow-lg"
              style={{ background: "linear-gradient(135deg, #000000, #1F2B1F)", color: "white" }}
            >
              <h4 className="fw-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Software Development
              </h4>
              <p style={{ fontFamily: "'Roboto', sans-serif" }}>Web & Mobile Application Solutions</p>
              <Link
                href="/software-development"
                className="btn w-100 fw-semibold"
                style={{
                  background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
                  color: "white",
                  fontFamily: "'Roboto Mono', monospace",
                }}
              >
                MORE
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div
              className="card h-100 text-center p-4 rounded-4 shadow-lg"
              style={{ background: "linear-gradient(135deg, #1F2B1F, #2C3E2C)", color: "white" }}
            >
              <h4 className="fw-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Tech Consultant
              </h4>
              <p style={{ fontFamily: "'Roboto', sans-serif" }}>Digital Innovation Consulting Solutions</p>
              <Link
                href="/tech-consultant"
                className="btn w-100 fw-semibold"
                style={{
                  background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
                  color: "white",
                  fontFamily: "'Roboto Mono', monospace",
                }}
              >
                MORE
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div
              className="card h-100 text-center p-4 rounded-4 shadow-lg"
              style={{ background: "linear-gradient(135deg, #000000, #FF8C42)", color: "white" }}
            >
              <h4 className="fw-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Artificial Intelligence
              </h4>
              <p style={{ fontFamily: "'Roboto', sans-serif" }}>
                Data Science, Machine Learning & AI solutions
              </p>
              <Link
                href="/artificial-intelligence"
                className="btn w-100 fw-semibold"
                style={{
                  background: "linear-gradient(90deg, #1F2B1F, #FF8C42)",
                  color: "white",
                  fontFamily: "'Roboto Mono', monospace",
                }}
              >
                MORE
              </Link>
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <section
          className="w-100 mt-5 p-5 rounded-4 shadow-lg"
          style={{
            background: "linear-gradient(135deg, #000000, #1F2B1F, #FF8C42)",
            color: "white",
          }}
        >
          <h2 className="fw-bold text-center mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            About Us
          </h2>
          <p className="text-center fs-5 mb-3" style={{ fontFamily: "'Roboto', sans-serif" }}>
            Dodeep provides cutting-edge software solutions, digital consulting, and AI-driven products. We empower businesses with advanced tools to achieve growth and efficiency.
          </p>
          <p className="text-center fs-6" style={{ fontFamily: "'Roboto', sans-serif" }}>
            We specialize in software development, web & mobile apps, tech consulting, and AI solutions. Innovation, reliability, and client satisfaction are at the core of Dodeep.
          </p>
        </section>
      </main>

      <style jsx>{`
        .card:hover {
          transform: translateY(-10px);
          transition: transform 0.3s;
        }
      `}</style>

      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto:wght@400;500&family=Roboto+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />
    </>
  );
}



























