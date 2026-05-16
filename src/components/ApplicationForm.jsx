export default function ApplicationForm({ form, setForm, addApplication }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <div className="grid md:grid-cols-4 gap-4 mb-4">
        <input className="border p-3 rounded-xl" placeholder="Company" value={form.company} onChange={(e)=>setForm({...form, company:e.target.value})}/>
        <input className="border p-3 rounded-xl" placeholder="Role" value={form.role} onChange={(e)=>setForm({...form, role:e.target.value})}/>
        <input className="border p-3 rounded-xl" type="date" value={form.date} onChange={(e)=>setForm({...form, date:e.target.value})}/>
        <select className="border p-3 rounded-xl" value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Selected</option>
        </select>
      </div>
      <button onClick={addApplication} className="w-full bg-black text-white py-3 rounded-xl">Add Application</button>
    </div>
  );
}