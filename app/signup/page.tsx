/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedMedical, setAcceptedMedical] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== repeatPassword) {
      alert("Die Passwörter stimmen nicht überein.");
      return;
    }
    if (!acceptedTerms || !acceptedMedical) {
      alert("Bitte akzeptieren Sie die Bedingungen, um fortzufahren.");
      return;
    }
    // Always name the user Max when they sign up
    if (typeof window !== "undefined") {
      localStorage.setItem("demoName", "Max");
    }
    
    router.push("/");
  };

  return (
    <div className="min-h-screen w-full flex flex-col relative bg-[#F1F8F2] overflow-hidden">
      
      {/* Blurred App Background Skeleton */}
      <div className="absolute inset-0 z-0 flex flex-col blur-[8px] opacity-60 pointer-events-none scale-105">
        <div className="h-20 bg-white/80 w-full shadow-sm flex items-end px-6 pb-4">
          <div className="w-32 h-6 bg-gray-200 rounded-full"></div>
        </div>
        <div className="flex-1 p-6 flex flex-col gap-6">
          <div className="w-full h-40 bg-white/80 rounded-[28px] shadow-sm"></div>
          <div className="w-full h-64 bg-white/80 rounded-[28px] shadow-sm"></div>
        </div>
        <div className="h-24 bg-white/80 w-full border-t border-gray-100 flex justify-around items-center px-6">
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      {/* Soft Background Ornaments over the skeleton */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-40 pointer-events-none z-0" style={{ background: "#78CDFB" }} />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full blur-[80px] opacity-30 pointer-events-none z-0" style={{ background: "#8AC590" }} />
      
      <main className="flex-1 w-full max-w-[480px] mx-auto p-6 flex flex-col justify-center relative z-10">
        
        <div className="bg-white/95 backdrop-blur-xl rounded-[32px] p-8 md:p-10 shadow-xl border border-white/50 flex flex-col gap-8 relative overflow-hidden">
          
          {/* Close Button */}
          <button 
            onClick={() => router.push('/welcome')}
            className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-[#F1F8F2] hover:bg-[#8AC590]/20 text-[#1D262B]/60 hover:text-[#1D262B] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="text-center mt-2">
            <div className="h-14 mx-auto flex items-center justify-center mb-6">
              <img src="/logo.png" alt="Viatolea Logo" className="h-full w-auto object-contain" />
            </div>
            
            <h1 className="text-[26px] font-bold mb-3 tracking-tight leading-tight" style={{ color: "#1D262B" }}>
              Willkommen bei viatolea!
            </h1>
            <p className="text-[15px] leading-relaxed font-medium" style={{ color: "#1D262B", opacity: 0.8 }}>
              Dein Eignungscheck war erfolgreich. Lege nun ein sicheres Passwort für dein Gesundheitstagebuch fest.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="flex flex-col gap-6">
            
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold" style={{ color: "#1D262B" }}>E-Mail-Adresse</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#1D262B]/40">mail</span>
                <input 
                  type="email" 
                  value="max.mustermann@beispiel.de" 
                  readOnly 
                  disabled
                  className="w-full pl-12 pr-4 py-4 rounded-[16px] text-[15px] border-none outline-none cursor-not-allowed font-medium"
                  style={{ backgroundColor: "#F1F8F2", color: "#1D262B", opacity: 0.7 }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold" style={{ color: "#1D262B" }}>Passwort</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#1D262B]/40">lock</span>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-[16px] text-[15px] bg-white border border-[#1D262B]/10 transition-all focus:outline-none focus:ring-2 focus:ring-[#8AC590] focus:border-[#8AC590] font-medium"
                  placeholder="Dein Passwort"
                  style={{ color: "#1D262B" }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold" style={{ color: "#1D262B" }}>Passwort wiederholen</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#1D262B]/40">lock_reset</span>
                <input 
                  type="password" 
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-[16px] text-[15px] bg-white border border-[#1D262B]/10 transition-all focus:outline-none focus:ring-2 focus:ring-[#8AC590] focus:border-[#8AC590] font-medium"
                  placeholder="Passwort wiederholen"
                  style={{ color: "#1D262B" }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-6 h-6 rounded-[8px] border flex-shrink-0 mt-0.5 transition-colors" 
                  style={{ 
                    backgroundColor: acceptedTerms ? "#8AC590" : "transparent",
                    borderColor: acceptedTerms ? "#8AC590" : "#1D262B33" 
                  }}
                >
                  <input type="checkbox" className="sr-only" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} required />
                  {acceptedTerms && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
                </div>
                <span className="text-[14px] leading-snug font-medium" style={{ color: "#1D262B", opacity: 0.85 }}>
                  Ich akzeptiere die Nutzungsbedingungen und Datenschutzbestimmungen.
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-6 h-6 rounded-[8px] border flex-shrink-0 mt-0.5 transition-colors" 
                  style={{ 
                    backgroundColor: acceptedMedical ? "#8AC590" : "transparent",
                    borderColor: acceptedMedical ? "#8AC590" : "#1D262B33" 
                  }}
                >
                  <input type="checkbox" className="sr-only" checked={acceptedMedical} onChange={(e) => setAcceptedMedical(e.target.checked)} required />
                  {acceptedMedical && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
                </div>
                <span className="text-[14px] leading-snug font-medium" style={{ color: "#1D262B", opacity: 0.85 }}>
                  Ich bestätige, dass ich die App nicht als Ersatz für eine akute ärztliche Behandlung nutze.
                </span>
              </label>
            </div>

            <button 
              type="submit"
              className="btn-primary mt-4"
            >
              Konto erstellen & Starten
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            
          </form>
        </div>
      </main>
    </div>
  );
}
