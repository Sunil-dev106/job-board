

import { useState, useEffect, useRef, useCallback } from "react";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import JobModal from "../components/JobModal";
import axios from "axios";

const GROQ_API_KEY = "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";


export default function Home({ savedJobs, saveJob }) {
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [aiSummary, setAiSummary] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const observer = useRef();

  const fetchJobs = useCallback(async (pageNum, searchTerm, filterTerm) => {
    setLoading(true);
    try {
      const category = filterTerm === "All" ? "software-dev" :
        filterTerm === "Full Time" ? "software-dev" :
        filterTerm === "Remote" ? "software-dev" : "software-dev";

      const res = await axios.get(
        `https://remotive.com/api/remote-jobs?category=${category}&limit=9&offset=${(pageNum - 1) * 9}`
      );

      const newJobs = res.data.jobs.map((job) => ({
        id: job.id,
        title: job.title,
        company: job.company_name,
        location: job.candidate_required_location || "Remote",
        type: job.job_type || "Full Time",
        salary: job.salary || "Not specified",
        skills: job.tags?.slice(0, 3) || [],
        description: job.description?.replace(/<[^>]+>/g, "").slice(0, 300) || "",
        url: job.url,
        logo: job.company_logo,
      }));

      if (newJobs.length === 0) setHasMore(false);
      setJobs((prev) => pageNum === 1 ? newJobs : [...prev, ...newJobs]);
    } catch (err) {
      console.error("API Error:", err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    setJobs([]);
    setPage(1);
    setHasMore(true);
    fetchJobs(1, search, filter);
  }, [search, filter]);

  useEffect(() => {
    if (page > 1) fetchJobs(page, search, filter);
  }, [page]);

  // Infinite scroll observer
  const lastJobRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const summarizeJob = async (job) => {
    setSelectedJob(job);
    setAiSummary("");
    setAiLoading(true);
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{
            role: "user",
            content: `Summarize this job in 3 bullet points. Short and clear:\n\n${job.description}`,
          }],
        }),
      });
      const data = await res.json();
      setAiSummary(data.choices[0].message.content);
    } catch (err) {
      setAiSummary("Could not generate summary.");
    }
    setAiLoading(false);
  };

  const filtered = jobs.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" || job.type === filter || job.location.includes(filter);
    return matchSearch && matchFilter;
  });

  return (
    // <div className="max-w-6xl mx-auto px-6 py-8">
    // <div className="w-full max-w-7xl mx-auto px-4 py-8">
    <div className="w-full max-w-[1800px] mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 style={{fontSize: '2rem', fontWeight: '800', color: '#f97316', marginBottom: '8px'}}>
          Find Your Dream Job
        </h2>
        <p style={{color: '#888888'}}>Real remote jobs — AI-powered search</p>
      </div>

      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar filter={filter} setFilter={setFilter} />

      {/* Jobs Grid */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
        {filtered.map((job, index) => {
          if (index === filtered.length - 1) {
            return (
              <div ref={lastJobRef} key={job.id}>
                <JobCard
                  job={job}
                  savedJobs={savedJobs}
                  saveJob={saveJob}
                  onSummarize={summarizeJob}
                />
              </div>
            );
          }
          return (
            <JobCard
              key={job.id}
              job={job}
              savedJobs={savedJobs}
              saveJob={saveJob}
              onSummarize={summarizeJob}
            />
          );
        })}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-10">
          <div style={{
            width: '40px', height: '40px',
            border: '3px solid #333',
            borderTop: '3px solid #f97316',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }}/>
        </div>
      )}

      {/* No more */}
      {!hasMore && !loading && (
        <p className="text-center py-8" style={{color: '#555'}}>
          No more jobs to load
        </p>
      )}

      {/* Empty */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-20" style={{color: '#555'}}>
          No jobs found. Try a different search!
        </div>
      )}

      {/* Modal */}
      {selectedJob && (
        <JobModal
          job={selectedJob}
          aiSummary={aiSummary}
          aiLoading={aiLoading}
          onClose={() => setSelectedJob(null)}
          savedJobs={savedJobs}
          saveJob={saveJob}
        />
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
// const GROQ_API_KEY = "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";



