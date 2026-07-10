"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  
  // State for interactive elements
  const [darkMode, setDarkMode] = useState(false);
  const [biometrics, setBiometrics] = useState(true);

  const SectionTitle = ({ title }: { title: string }) => (
    <h2 style={{ fontSize: "11px", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-on-surface-variant)", marginTop: "24px", marginBottom: "8px", marginLeft: "12px" }}>
      {title}
    </h2>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", backgroundColor: "var(--color-mint-surface)", boxSizing: "border-box" }}>
      
      {/* Top App Bar */}
      <header className="w-full top-0 sticky z-50 flex justify-between items-center px-4 py-4 bg-mint-surface">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface text-2xl">arrow_back</span>
        </button>
        <h1 className="font-bold text-lg text-on-surface flex-1 text-center mr-10">
          Settings
        </h1>
      </header>

      {/* Main Content */}
      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "0 16px 32px 16px", boxSizing: "border-box" }}>
        
        {/* Account */}
        <SectionTitle title="Account" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          <button className="flex items-center justify-between p-4 border-b border-secondary/10 hover:bg-surface-container-lowest transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">person</span>
              <span className="text-[15px] text-on-surface">Personal Information</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
          </button>
          <button className="flex items-center justify-between p-4 border-b border-secondary/10 hover:bg-surface-container-lowest transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">password</span>
              <span className="text-[15px] text-on-surface">Change Password</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
          </button>
          <button className="flex items-center justify-between p-4 hover:bg-surface-container-lowest transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
              <span className="text-[15px] text-on-surface">Subscription & Billing</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
          </button>
        </div>

        {/* Preferences */}
        <SectionTitle title="Preferences" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 border-b border-secondary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">dark_mode</span>
              <span className="text-[15px] text-on-surface">Dark Mode</span>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full relative transition-colors duration-300 ease-in-out ${darkMode ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-sm ${darkMode ? 'translate-x-[26px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>

          <button className="flex items-center justify-between p-4 hover:bg-surface-container-lowest transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">language</span>
              <span className="text-[15px] text-on-surface">Language</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[14px] text-on-surface-variant">English</span>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </div>
          </button>
        </div>

        {/* Security & Privacy */}
        <SectionTitle title="Security & Privacy" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          
          <div className="flex items-center justify-between p-4 border-b border-secondary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">fingerprint</span>
              <div className="flex flex-col">
                <span className="text-[15px] text-on-surface">Biometric Login</span>
                <span className="text-[12px] text-on-surface-variant">Use FaceID or TouchID</span>
              </div>
            </div>
            <button 
              onClick={() => setBiometrics(!biometrics)}
              className={`w-12 h-6 rounded-full relative transition-colors duration-300 ease-in-out ${biometrics ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-sm ${biometrics ? 'translate-x-[26px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>

          <button className="flex items-center justify-between p-4 hover:bg-surface-container-lowest transition-colors text-left">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">policy</span>
              <span className="text-[15px] text-on-surface">Privacy Policy</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
          </button>
        </div>

        {/* Danger Zone */}
        <SectionTitle title="Danger Zone" />
        <div className="bg-white rounded-3xl shadow-sm border border-error/20 overflow-hidden flex flex-col">
          <button className="flex items-center gap-4 p-4 hover:bg-error-container/10 transition-colors text-left">
            <span className="material-symbols-outlined text-error">delete_forever</span>
            <span className="text-[15px] text-error font-bold">Delete Account</span>
          </button>
        </div>

      </main>
    </div>
  );
}
