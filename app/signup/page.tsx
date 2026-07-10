"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoName, setDemoName] = useState("");

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Proceed to journey directly for the prototype
    router.push("/journey");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", backgroundColor: "var(--color-mint-surface)", position: "relative", overflow: "hidden", boxSizing: "border-box" }}>
      
      {/* Background Ornaments */}
      <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "200px", height: "200px", background: "var(--color-primary-container)", borderRadius: "9999px", filter: "blur(60px)", opacity: 0.3, zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "-100px", right: "-50px", width: "300px", height: "300px", background: "var(--color-water-accent)", borderRadius: "9999px", filter: "blur(80px)", opacity: 0.2, zIndex: 0 }} />

      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "24px", boxSizing: "border-box", position: "relative", zIndex: 1 }}>
        
        {/* Top Right Demo Button */}
        <div style={{ display: "flex", justifyContent: "flex-end", width: "100%", marginBottom: "4px" }}>
          <button 
            onClick={() => setShowDemoModal(true)}
            style={{ color: "var(--color-primary)", fontWeight: "bold", fontSize: "14px", background: "none", border: "none", cursor: "pointer", padding: "4px 8px" }}
          >
            Use app demo &rarr;
          </button>
        </div>

        {/* Header / Logo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "20px", marginBottom: "32px", width: "100%" }}>
          <img src="/logo.png" alt="Viatolea" style={{ height: "40px", width: "auto", objectFit: "contain", marginBottom: "24px" }} />
          <h1 style={{ fontFamily: "var(--font-literata)", fontSize: "32px", fontWeight: "bold", color: "var(--color-primary)", textAlign: "center", margin: "0 0 8px 0" }}>
            Create Account
          </h1>
          <p style={{ color: "var(--color-on-surface-variant)", fontSize: "16px", textAlign: "center", margin: 0 }}>
            Start building your personal library today.
          </p>
        </div>

        {/* Sign Up Form Card */}
        <form 
          onSubmit={handleSignUp}
          className="bg-white border border-secondary/10 shadow-lg" 
          style={{ width: "100%", borderRadius: "24px", padding: "32px 24px", display: "flex", flexDirection: "column", gap: "20px", boxSizing: "border-box" }}
        >
          
          {/* Name Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", boxSizing: "border-box" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold", color: "var(--color-on-surface)", paddingLeft: "4px" }}>
              Full Name
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "20px" }}>person</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Jane Doe"
                style={{ width: "100%", padding: "16px 16px 16px 48px", borderRadius: "16px", fontSize: "16px", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Email Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", boxSizing: "border-box" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold", color: "var(--color-on-surface)", paddingLeft: "4px" }}>
              Email address
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "20px" }}>mail</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="you@example.com"
                style={{ width: "100%", padding: "16px 16px 16px 48px", borderRadius: "16px", fontSize: "16px", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", boxSizing: "border-box" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold", color: "var(--color-on-surface)", paddingLeft: "4px" }}>
              Password
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "20px" }}>lock</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="••••••••"
                style={{ width: "100%", padding: "16px 16px 16px 48px", borderRadius: "16px", fontSize: "16px", boxSizing: "border-box" }}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div style={{ width: "100%", marginTop: "12px", boxSizing: "border-box" }}>
            <button
              type="submit"
              className="bg-primary text-white squishy-button shadow-md transition-all"
              style={{ width: "100%", padding: "16px", borderRadius: "16px", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "18px", fontWeight: "bold", borderBottomColor: "#4a6548", borderBottomWidth: "3px", boxSizing: "border-box", border: "none" }}
            >
              Sign Up
            </button>
          </div>
          
        </form>

        {/* Footer Links */}
        <div style={{ marginTop: "24px", display: "flex", justifyContent: "center", width: "100%", gap: "8px" }}>
          <span style={{ color: "var(--color-on-surface-variant)", fontSize: "15px" }}>Already have an account?</span>
          <Link href="/signin" style={{ color: "var(--color-primary)", fontWeight: "bold", fontSize: "15px", textDecoration: "none" }}>
            Sign in
          </Link>
        </div>
      </main>

      {/* Demo Modal */}
      {showDemoModal && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.4)", padding: "20px" }}>
          <div className="bg-white rounded-2xl shadow-2xl animate-in zoom-in-95" style={{ width: "100%", maxWidth: "320px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px", boxSizing: "border-box" }}>
            <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "var(--color-primary)", margin: 0 }}>Start Demo</h3>
            <p style={{ fontSize: "14px", color: "var(--color-on-surface-variant)", margin: 0 }}>Please enter your name to personalize your demo experience.</p>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={demoName} 
              onChange={(e) => setDemoName(e.target.value)}
              className="bg-surface-container-low border border-outline-variant text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", fontSize: "16px", boxSizing: "border-box" }}
            />
            <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
              <button 
                onClick={() => setShowDemoModal(false)}
                style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "var(--color-surface-container-high)", color: "var(--color-on-surface)", fontWeight: "bold", border: "none" }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (demoName.trim()) {
                    if (typeof window !== "undefined") {
                      localStorage.setItem('demoName', demoName);
                    }
                    router.push("/journey");
                  }
                }}
                className="bg-primary text-white"
                style={{ flex: 1, padding: "12px", borderRadius: "12px", fontWeight: "bold", border: "none" }}
              >
                Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
