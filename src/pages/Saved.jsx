import JobCard from "../components/JobCard";

export default function Saved({ savedJobs, saveJob }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Saved Jobs
        </h2>
        <p className="text-gray-400">Jobs you bookmarked for later</p>
      </div>

      {savedJobs.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          <p className="text-4xl mb-4">🔖</p>
          <p className="text-lg">No saved jobs yet!</p>
          <p className="text-sm mt-2">Go to Find Jobs and bookmark your favorites.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              savedJobs={savedJobs}
              saveJob={saveJob}
              onSummarize={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}