export default function FilterBar({ filter, setFilter }) {
//   const filters = ["All", "Full Time", "Contract", "Remote", "Bangalore", "Hyderabad", "Pune"];
const filters = ["All", "Worldwide", "USA", "Europe", "UK", "Canada", "India"];

  return (
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          style={{
            background: filter === f ? '#f97316' : 'transparent',
            border: '1px solid #f97316',
            color: filter === f ? '#000000' : '#f97316',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {f}
        </button>
      ))}
    </div>
  );
}