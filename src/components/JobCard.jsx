export default function JobCard({ job, savedJobs, saveJob, onSummarize }) {
  const isSaved = savedJobs.find((j) => j.id === job.id);

  return (
    <div
      style={{
        background: '#111111',
        border: '1px solid #f97316',
        borderRadius: '16px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        // minHeight: '350px',
        transition: 'all 0.2s',
        boxShadow: '0 0 10px rgba(249,115,22,0.1)',

      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(249,115,22,0.4)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 10px rgba(249,115,22,0.1)'}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          {job.logo ? (
  <img 
    src={job.logo} 
    alt={job.company}
    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
    style={{width: '45px', height: '45px', borderRadius: '8px', objectFit: 'contain', background: '#222', padding: '4px', marginBottom: '8px'}} 
  />
) : null}
<div style={{
  width: '45px', height: '45px', borderRadius: '8px',
  background: '#f97316', display: job.logo ? 'none' : 'flex',
  alignItems: 'center', justifyContent: 'center',
  fontWeight: 'bold', color: '#000', fontSize: '18px', marginBottom: '8px'
}}>
  {job.company[0]}
</div> 
<h3 className="font-bold text-white text-base">{job.title}</h3>
<p style={{color: '#f97316'}}>{job.company}</p>
        </div>
        <button
          onClick={() => saveJob(job)}
          className="text-xl hover:scale-110 transition"
        >
          {isSaved ? "🔖" : "🤍"}
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-wrap gap-2 text-xs" style={{color: '#aaaaaa'}}>
        <span>📍 {job.location}</span>
        <span>💼 {job.type}</span>
        <span style={{color: '#f97316'}}>💰 {job.salary}</span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {job.skills.map((skill, i) => (
          <span
            key={i}
            style={{
              background: 'rgba(249,115,22,0.15)',
              border: '1px solid #f97316',
              color: '#f97316',
              padding: '2px 10px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: '600',
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Description */}
      <p style={{color: '#888888', fontSize: '12px', lineHeight: '1.5'}}>
        {job.description.slice(0, 100)}...
      </p>

      {/* Button */}
      <button
        onClick={() => onSummarize(job)}
        style={{
          background: 'linear-gradient(to right, #f97316, #f59e0b)',
          color: '#000000',
          padding: '10px',
          borderRadius: '12px',
          fontWeight: 'bold',
          fontSize: '13px',
          border: 'none',
          cursor: 'pointer',
          marginTop: 'auto',
        }}
      >
        ✨ AI Summary
      </button>
    </div>
  );
}