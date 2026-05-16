export default function FilterDropdown({ filter, setFilter }) {
  return (
    <select className="border p-3 rounded-xl mb-6" value={filter} onChange={(e)=>setFilter(e.target.value)}>
      <option>All</option>
      <option>Applied</option>
      <option>Interview</option>
      <option>Rejected</option>
      <option>Selected</option>
    </select>
  );
}