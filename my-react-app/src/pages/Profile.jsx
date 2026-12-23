import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

// --- MOCK DATA (Replace these with your actual backend fetches) ---
const mockProjects = [
  { 
    id: 1, 
    title: "Autumn Lookbook 2024", 
    date: "Oct 12, 2024", 
    status: "In Progress", 
    type: "Fashion Shoot", 
    deliverables: "50 Retouched Photos", 
    description: "Seasonal fashion catalog shooting at the downtown studio.",
    link: "#"
  },
  { 
    id: 2, 
    title: "Product Campaign - X", 
    date: "Aug 05, 2024", 
    status: "Completed", 
    type: "Commercial", 
    deliverables: "120 High-Res Images, 2 Promo Videos", 
    description: "Main campaign for the new product line launch.",
    link: "#"
  }
];

const mockInvoices = [
  { id: "INV-0824", amount: "$1,200", status: "Paid", date: "Aug 10, 2024" },
  { id: "INV-1024", amount: "$850", status: "Pending", date: "Oct 15, 2024" }
];
// ------------------------------------------------------------------

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedProject, setSelectedProject] = useState(null);

  // Helper to format tab names
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "projects", label: "My Projects" },
    { id: "billing", label: "Billing & Invoices" }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-12 px-5 flex justify-center items-start selection:bg-[#d4af37] selection:text-black relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#d4af37]/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-4xl relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left">
            <h1 className="font-['Syncopate'] text-2xl md:text-4xl tracking-[5px] uppercase text-white mb-3">
              Client <span className="text-[#d4af37]">Portal</span>
            </h1>
            <p className="text-white/50 tracking-widest text-sm uppercase">Manage your studio account</p>
          </div>
          
          {/* Quick Action Button */}
          <button className="px-6 py-3 bg-[#d4af37] text-black font-['Syncopate'] text-xs tracking-widest uppercase hover:bg-white transition-colors duration-300">
            Book Session
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          
          {/* Banner & Avatar */}
          <div className="h-32 bg-gradient-to-r from-black via-[#d4af37]/20 to-black relative border-b border-white/5">
            <div className="absolute -bottom-12 left-8 md:left-12 flex items-end gap-6">
              {user?.profilePic ? (
                <img 
                  src={user.profilePic} 
                  alt={user.name} 
                  className="w-24 h-24 rounded-full border-4 border-[#050505] object-cover shadow-xl"
                />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-[#050505] bg-[#111] flex items-center justify-center text-[#d4af37] shadow-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
              )}
              <div className="pb-2 hidden md:block">
                <h2 className="text-2xl font-light tracking-wide text-white">{user?.name}</h2>
                <p className="text-[#d4af37] text-xs font-['Syncopate'] uppercase tracking-widest mt-1">{user?.role || "Client"}</p>
              </div>
            </div>
          </div>

          <div className="pt-16 pb-10 px-8 md:px-12">
            {/* Mobile Name Display (Hidden on Desktop) */}
            <div className="mb-8 md:hidden">
              <h2 className="text-2xl font-light tracking-wide text-white">{user?.name}</h2>
              <p className="text-[#d4af37] text-xs font-['Syncopate'] uppercase tracking-widest mt-1">{user?.role || "Client"}</p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-8 border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 text-xs font-['Syncopate'] uppercase tracking-[2px] whitespace-nowrap transition-all duration-300 relative ${
                    activeTab === tab.id ? "text-[#d4af37]" : "text-white/40 hover:text-white"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] shadow-[0_0_10px_#d4af37]"></span>
                  )}
                </button>
              ))}
            </div>

            {/* TAB CONTENT: Overview */}
            {activeTab === "overview" && (
              <div className="animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <div className="bg-black/40 p-6 rounded-xl border border-white/5 hover:border-[#d4af37]/30 transition-colors">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-2 font-['Syncopate']">Email</p>
                    <p className="text-white tracking-wider font-light">{user?.email}</p>
                  </div>
                  <div className="bg-black/40 p-6 rounded-xl border border-white/5 hover:border-[#d4af37]/30 transition-colors">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-2 font-['Syncopate']">Phone</p>
                    <p className="text-white tracking-wider font-light">{user?.phone || "Not provided"}</p>
                  </div>
                  <div className="bg-black/40 p-6 rounded-xl border border-white/5 hover:border-[#d4af37]/30 transition-colors">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-2 font-['Syncopate']">Account Status</p>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                      <p className="text-white tracking-wider font-light">Active Member</p>
                    </div>
                  </div>
                  <div className="bg-black/40 p-6 rounded-xl border border-white/5 hover:border-[#d4af37]/30 transition-colors">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-2 font-['Syncopate']">Member Since</p>
                    <p className="text-white tracking-wider font-light">{new Date(user?.createdAt).getFullYear() || "2024"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Projects */}
            {activeTab === "projects" && (
              <div className="animate-fade-in grid gap-4">
                {mockProjects.length > 0 ? (
                  mockProjects.map(project => (
                    <div 
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="group flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-black/40 border border-white/5 rounded-xl hover:border-[#d4af37]/50 cursor-pointer transition-all duration-300"
                    >
                      <div>
                        <h3 className="text-lg text-white mb-1 group-hover:text-[#d4af37] transition-colors">{project.title}</h3>
                        <p className="text-sm text-white/50">{project.type} • {project.date}</p>
                      </div>
                      <div className="mt-4 md:mt-0 flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs tracking-wider border ${
                          project.status === "Completed" ? "border-green-500/50 text-green-400 bg-green-500/10" : "border-blue-500/50 text-blue-400 bg-blue-500/10"
                        }`}>
                          {project.status}
                        </span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white/30 group-hover:text-[#d4af37] transition-colors">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-white/50 text-center py-10">No projects found.</p>
                )}
              </div>
            )}

            {/* TAB CONTENT: Billing */}
            {activeTab === "billing" && (
              <div className="animate-fade-in grid gap-4">
                {mockInvoices.map(invoice => (
                  <div key={invoice.id} className="flex justify-between items-center p-6 bg-black/40 border border-white/5 rounded-xl">
                    <div>
                      <h3 className="text-white mb-1">Invoice {invoice.id}</h3>
                      <p className="text-sm text-white/50">{invoice.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg text-white">{invoice.amount}</p>
                      <p className={`text-xs mt-1 uppercase tracking-widest font-['Syncopate'] ${
                        invoice.status === "Paid" ? "text-green-500" : "text-[#d4af37]"
                      }`}>
                        {invoice.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Logout Action (Always visible at bottom) */}
            <div className="flex justify-end items-center pt-10 mt-10 border-t border-white/10">
              <button 
                onClick={logout}
                className="group relative overflow-hidden px-8 py-3 rounded-full border border-red-500/30 text-red-400 hover:text-white hover:border-red-500 transition-all duration-300"
              >
                <span className="relative z-10 text-xs font-['Syncopate'] uppercase tracking-[3px]">
                  Sign Out
                </span>
                <div className="absolute inset-0 bg-red-500 scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] z-0"></div>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0a0a0a] border border-[#d4af37]/30 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative animate-scale-in">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h3 className="text-xl font-light text-white">{selectedProject.title}</h3>
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div>
                <p className="text-[#d4af37] text-xs font-['Syncopate'] uppercase tracking-widest mb-2">Description</p>
                <p className="text-white/70 font-light text-sm leading-relaxed">{selectedProject.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/40 text-xs uppercase mb-1">Date</p>
                  <p className="text-white text-sm">{selectedProject.date}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-white/40 text-xs uppercase mb-1">Status</p>
                  <p className="text-white text-sm">{selectedProject.status}</p>
                </div>
              </div>

              <div>
                <p className="text-[#d4af37] text-xs font-['Syncopate'] uppercase tracking-widest mb-2">Deliverables</p>
                <p className="text-white/70 font-light text-sm">{selectedProject.deliverables}</p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 bg-black/20 flex justify-end">
              <a 
                href={selectedProject.link} 
                className="px-6 py-2 bg-[#d4af37] text-black text-xs font-['Syncopate'] uppercase tracking-widest hover:bg-white transition-colors"
              >
                View Gallery
              </a>
            </div>

          </div>
        </div>
      )}

      {/* Add this minimal CSS to your global stylesheet (e.g., index.css) for the animations to work */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
}