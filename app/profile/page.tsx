"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  
  // State for interactive elements
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Jane Doe");
  const [email, setEmail] = useState("jane.doe@example.com");
  const [notifications, setNotifications] = useState(true);
  const [diet, setDiet] = useState("Omnivore");
  const [mealsPerDay, setMealsPerDay] = useState(3);
  const [mealNames, setMealNames] = useState<{[key: number]: string}>({});

  useEffect(() => {
    const savedName = localStorage.getItem('demoName');
    if (savedName) setName(savedName);
    const savedMeals = localStorage.getItem('mealsPerDay');
    if (savedMeals) setMealsPerDay(parseInt(savedMeals, 10));
    const savedMealNames = localStorage.getItem('customMealNames');
    if (savedMealNames) setMealNames(JSON.parse(savedMealNames));
  }, []);

  const handleMealsChange = (newVal: number) => {
    setMealsPerDay(newVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mealsPerDay', newVal.toString());
    }
  };

  const handleMealNameChange = (index: number, newName: string) => {
    const updated = { ...mealNames, [index]: newName };
    setMealNames(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('customMealNames', JSON.stringify(updated));
    }
  };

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
          Profile
        </h1>
      </header>

      {/* Main Content */}
      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "0 16px 32px 16px", boxSizing: "border-box" }}>
        
        {/* User Profile Card */}
        <div className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-secondary/10 mb-6 mt-2 relative overflow-hidden">
          <div className="absolute top-0 w-full h-16 bg-primary-container/40" />
          <div className="w-20 h-20 bg-white rounded-full p-1 z-10 relative shadow-sm border border-secondary/10">
            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined" style={{ fontSize: '40px', fontVariationSettings: `"FILL" 1` }}>person</span>
            </div>
          </div>
          {isEditing ? (
            <div className="w-full mt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Name *</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2 text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">Email</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2 text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-surface-container-lowest border border-outline-variant/30 text-on-surface-variant font-bold text-[13px] py-2 rounded-full hover:bg-surface-container transition-colors active:scale-95 shadow-sm"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setIsEditing(false);
                    if (typeof window !== 'undefined') {
                      localStorage.setItem('demoName', name);
                    }
                  }}
                  disabled={!name.trim()}
                  className="flex-1 bg-primary text-white font-bold text-[13px] py-2 rounded-full hover:bg-primary/90 transition-colors active:scale-95 shadow-sm disabled:opacity-50 disabled:active:scale-100"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-[20px] font-bold text-on-surface mt-3 tracking-tight">{name}</h2>
              <p className="text-[13px] text-on-surface-variant mb-1">{email || "No email provided"}</p>
              <button 
                onClick={() => setIsEditing(true)}
                className="mt-4 bg-surface-container-lowest border border-outline-variant/30 text-primary font-bold text-[13px] px-6 py-2 rounded-full hover:bg-surface-container transition-colors active:scale-95 shadow-sm"
              >
                Edit Profile
              </button>
            </>
          )}
        </div>

        {/* User Settings */}
        <SectionTitle title="User Settings" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          
          {/* Notifications */}
          <div className="flex items-center justify-between p-4 border-b border-secondary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
              <span className="text-[15px] text-on-surface">Notifications</span>
            </div>
            <button 
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full relative transition-colors duration-300 ease-in-out ${notifications ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-sm ${notifications ? 'translate-x-[26px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>

          {/* Diet Preferences */}
          <div className="flex flex-col p-4 border-b border-secondary/10 gap-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">eco</span>
              <span className="text-[15px] text-on-surface">Diet</span>
            </div>
            <div className="flex bg-surface-container-low p-1 rounded-xl">
              {['Omnivore', 'Vegetarian', 'Vegan'].map((option) => (
                <button
                  key={option}
                  onClick={() => setDiet(option)}
                  className={`flex-1 py-2 text-[13px] font-bold rounded-lg transition-all ${diet === option ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-container'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Meals Per Day */}
          <div className="flex items-center justify-between p-4 border-b border-secondary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">restaurant</span>
              <span className="text-[15px] text-on-surface">Meals per day</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleMealsChange(Math.max(1, mealsPerDay - 1))}
                className="w-8 h-8 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>remove</span>
              </button>
              <span className="font-bold text-[16px] w-4 text-center">{mealsPerDay}</span>
              <button 
                onClick={() => handleMealsChange(Math.min(6, mealsPerDay + 1))}
                className="w-8 h-8 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
              </button>
            </div>
          </div>

          {/* Meal Times */}
          {[...Array(mealsPerDay)].map((_, i) => (
            <div key={i} className={`flex items-center justify-between p-4 ${i !== mealsPerDay - 1 ? 'border-b border-secondary/10' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-container/50 text-primary flex items-center justify-center text-[12px] font-bold">
                  {i + 1}
                </div>
                <input
                  type="text"
                  value={mealNames[i] !== undefined ? mealNames[i] : (["Breakfast", "Lunch", "Dinner", "Snack", "Meal 5", "Meal 6"][i] || `Meal ${i + 1}`)}
                  onChange={(e) => handleMealNameChange(i, e.target.value)}
                  className="text-[15px] text-on-surface bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-primary/20 rounded px-1 w-[120px]"
                />
              </div>
              <div className="flex items-center gap-1 bg-surface-container-low px-3 py-1.5 rounded-lg">
                <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '16px' }}>schedule</span>
                <span className="text-[14px] font-bold text-on-surface">{['08:00', '12:00', '18:00', '20:00', '22:00', '23:00'][i] || '12:00'}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <SectionTitle title="Contact" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          <div className="flex items-center gap-4 p-4 border-b border-secondary/10">
            <span className="material-symbols-outlined text-on-surface-variant">mail</span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider">Email</span>
              <span className="text-[15px] text-on-surface">support@viatolea.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <span className="material-symbols-outlined text-on-surface-variant">call</span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider">Phone</span>
              <span className="text-[15px] text-on-surface">+1 (800) 123-4567</span>
            </div>
          </div>
        </div>

        {/* App Info */}
        <SectionTitle title="App Info" />
        <div className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
          <div className="flex items-center gap-4 p-4 border-b border-secondary/10">
            <span className="material-symbols-outlined text-on-surface-variant">badge</span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider">User ID</span>
              <span className="text-[13px] text-on-surface font-mono">3waeg75392142eas302562346</span>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <span className="material-symbols-outlined text-on-surface-variant">info</span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider">Version</span>
              <span className="text-[13px] text-on-surface">2.2.0+122 · Build 36</span>
            </div>
          </div>
        </div>

        {/* User Manual Button */}
        <button className="mt-8 bg-white rounded-2xl shadow-sm border border-secondary/10 p-4 flex items-center justify-between hover:bg-surface-container-lowest transition-colors active:scale-95 duration-200">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">menu_book</span>
            <span className="text-[16px] font-bold text-on-surface">User Manual</span>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
        </button>

      </main>
    </div>
  );
}
