export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🔍</span>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search jobs, companies, skills..."
        style={{
          width: '100%',
          background: '#111111',
          border: '1px solid #f97316',
          borderRadius: '999px',
          padding: '12px 16px 12px 44px',
          fontSize: '14px',
          color: 'white',
          outline: 'none',
        }}
        onFocus={e => e.target.style.boxShadow = '0 0 15px rgba(249,115,22,0.4)'}
        onBlur={e => e.target.style.boxShadow = 'none'}
      />
    </div>
  );
}