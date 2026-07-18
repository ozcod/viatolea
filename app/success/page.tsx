/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import TopAppBar from "../components/TopAppBar";
import BottomNavBar from "../components/BottomNavBar";

export default function SuccessPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", paddingBottom: "120px", backgroundColor: "var(--color-mint-surface)" }}>
      <TopAppBar />

      {/* Main container with fixed 100% width, flexible height, and safe alignments */}
      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", alignItems: "center", justifyContent: "center", padding: "24px 20px 48px", boxSizing: "border-box" }}>
        
        {/* Celebration Illustration Card */}
        <div style={{ position: "relative", width: "100%", maxWidth: "320px", aspectRatio: "1/1", marginBottom: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl scale-75 animate-pulse"></div>
          <img
            alt="Success Illustration"
            className="relative z-10 w-full h-full object-contain drop-shadow-xl animate-[bounce_3s_infinite]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8dQIHVi-ueTloExLA315H6d0L6v-Y7hYxnCUxPaGve0pXeKtR_PIi4lO2e9biRh1YqDAkdqnJlQ-x-LVvgNvuAgizs0KPvY_L1D6Vf7U6m9AIsZL9S35IsTFe0uvUGiDgxPclUjbRIIOP_WgnlDSz1q89-G6c_6JscRwtN1OJx5YMZ3OEW5c_VFKZyjEx9SzPUILWvNYabmO67sB33KhGlPBZBi_ujX7yJUBTyRz3DTQ6JavDhRNjLhrJmNehBLfwoWJ-xL7sIdc"
          />
        </div>

        {/* Copy Section */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "16px", width: "100%", maxWidth: "384px", boxSizing: "border-box" }}>
          <h2 className="text-primary font-bold leading-tight" style={{ fontSize: "28px", margin: 0 }}>
            Congratulations!
          </h2>
          <p className="text-on-surface-variant leading-relaxed" style={{ fontSize: "18px", padding: "0 12px", margin: 0 }}>
            Your meal record has been saved. You are one step closer to a healthy lifestyle.
          </p>
        </div>

        {/* Reward/Streak Indicator (Visual Bonus) */}
        <div className="bg-white/50 border border-secondary/10 backdrop-blur-sm" style={{ marginTop: "32px", display: "flex", gap: "12px", padding: "12px", borderRadius: "12px", boxSizing: "border-box" }}>
          <div className="bg-tertiary-fixed text-on-tertiary-fixed" style={{ padding: "8px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: `"FILL" 1` }}>star</span>
            <span style={{ fontSize: "14px", fontWeight: "bold" }}>+50 Vitality</span>
          </div>
          <div className="bg-primary-container/20 text-primary" style={{ padding: "8px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: `"FILL" 1` }}>local_fire_department</span>
            <span style={{ fontSize: "14px", fontWeight: "bold" }}>3 Day Streak</span>
          </div>
        </div>

        {/* Action Button */}
        <div style={{ marginTop: "48px", width: "100%", maxWidth: "320px", display: "flex", justifyContent: "center", boxSizing: "border-box" }}>
          <Link
            href="/journal"
            className="bg-primary text-white font-bold squishy-button shadow-md transition-all"
            style={{ width: "100%", padding: "16px", borderRadius: "12px", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "20px", borderBottomColor: "#4a6548", borderBottomWidth: "3px", boxSizing: "border-box", textDecoration: "none" }}
          >
            Weiter zum Journal{" "}
            <span className="material-symbols-outlined" style={{ marginLeft: "8px" }}>
              arrow_forward
            </span>
          </Link>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
