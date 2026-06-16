import { useState } from "react";
import Home from "./pages/Home";
import Saved from "./pages/Saved";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [savedJobs, setSavedJobs] = useState([]);

  const saveJob = (job) => {
    setSavedJobs((prev) =>
      prev.find((j) => j.id === job.id)
        ? prev.filter((j) => j.id !== job.id)
        : [...prev, job]
    );
  };

  return (
    <div className="min-h-screen text-white" style={{background: '#0a0a0a'}}>
      {/* Navbar */}
      <nav style={{background: '#111111', borderBottom: '1px solid #f97316'}} className="px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔥</span>
          <h1 className="text-xl font-bold" style={{color: '#f97316'}}>
            AI Job Board
          </h1>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setActivePage("home")}
            style={{
              background: activePage === "home" ? '#f97316' : 'transparent',
              border: '1px solid #f97316',
              color: activePage === "home" ? '#000' : '#f97316',
            }}
            className="px-4 py-2 rounded-lg font-bold text-sm transition"
          >
            🔍 Find Jobs
          </button>
          <button
            onClick={() => setActivePage("saved")}
            style={{
              background: activePage === "saved" ? '#f97316' : 'transparent',
              border: '1px solid #f97316',
              color: activePage === "saved" ? '#000' : '#f97316',
            }}
            className="px-4 py-2 rounded-lg font-bold text-sm transition"
          >
            🔖 Saved ({savedJobs.length})
          </button>
        </div>
      </nav>

      {activePage === "home" ? (
        <Home savedJobs={savedJobs} saveJob={saveJob} />
      ) : (
        <Saved savedJobs={savedJobs} saveJob={saveJob} />
      )}
    </div>
  );
}

export default App;