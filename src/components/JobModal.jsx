export default function JobModal({ job, aiSummary, aiLoading, onClose, savedJobs, saveJob }) {
  const isSaved = savedJobs.find((j) => j.id === job.id);

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 50, padding: '16px'
    }}>
      <div style={{
        background: '#111111',
        border: '1px solid #f97316',
        borderRadius: '20px',
        padding: '24px',
        maxWidth: '520px',
        width: '100%',
        boxShadow: '0 0 40px rgba(249,115,22,0.3)',
      }}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">{job.title}</h2>
            <p style={{color: '#f97316'}} className="font-medium">{job.company}</p>
          </div>
          <button
            onClick={onClose}
            style={{color: '#f97316', fontSize: '22px', background: 'none', border: 'none', cursor: 'pointer'}}
          >
            ✕
          </button>
        </div>

        {/* Info */}
        <div className="flex flex-wrap gap-3 text-sm mb-4" style={{color: '#aaaaaa'}}>
          <span>📍 {job.location}</span>
          <span>💼 {job.type}</span>
          <span style={{color: '#f97316'}}>💰 {job.salary}</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills.map((skill, i) => (
            <span key={i} style={{
              background: 'rgba(249,115,22,0.15)',
              border: '1px solid #f97316',
              color: '#f97316',
              padding: '3px 12px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '600',
            }}>
              {skill}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="mb-4">
          <h3 style={{color: '#f97316', fontSize: '13px', fontWeight: 'bold', marginBottom: '8px'}}>
            Job Description
          </h3>
          <p style={{color: '#aaaaaa', fontSize: '13px', lineHeight: '1.6'}}>{job.description}</p>
        </div>

        {/* AI Summary */}
        <div style={{
          background: 'rgba(249,115,22,0.08)',
          border: '1px solid rgba(249,115,22,0.4)',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '16px',
        }}>
          <p style={{color: '#f97316', fontSize: '11px', fontWeight: 'bold', letterSpacing: '0.05em', marginBottom: '8px'}}>
            ✨ AI SUMMARY
          </p>
          {aiLoading ? (
            <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#aaaaaa', fontSize: '13px'}}>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="#f97316" strokeWidth="4"/>
                <path className="opacity-75" fill="#f97316" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              AI summarizing...
            </div>
          ) : (
            <p style={{color: '#dddddd', fontSize: '13px', lineHeight: '1.6', whiteSpace: 'pre-line'}}>
              {aiSummary || "Click AI Summary to generate"}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => saveJob(job)}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: 'bold',
              cursor: 'pointer',
              background: isSaved ? 'rgba(249,115,22,0.2)' : 'transparent',
              border: '1px solid #f97316',
              color: '#f97316',
            }}
          >
            {isSaved ? "🔖 Saved" : "🤍 Save Job"}
          </button>
          <button
  onClick={() => window.open(job.url, '_blank')}
  style={{
    flex: 1,
    padding: '10px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    background: 'linear-gradient(to right, #f97316, #f59e0b)',
    color: '#000000',
    border: 'none',
  }}
>
  Apply Now →
</button>
        </div>
      </div>
    </div>
  );
}