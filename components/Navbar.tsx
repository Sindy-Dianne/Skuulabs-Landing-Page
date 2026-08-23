"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">
          <div className="logo" aria-hidden>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" fill="#0B5FFF" />
              <path d="M7 12a5 5 0 0110 0" stroke="#B4FFE5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="wordmark">
            <span className="sku">Skuulabs</span>
          </div>
        </div>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#experiments">Experiments</a>
          <a href="#how">How It Works</a>
          <a href="#schools">For Schools</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <a className="btn primary" href="#get-started">Get Started</a>
        </div>

        <button
          aria-label="Toggle menu"
          className={`hamburger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((s) => !s)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
