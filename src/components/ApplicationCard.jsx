export default function ApplicationCard({ app, deleteApplication }) {
  const colors = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-yellow-100 text-yellow-700',
    Rejected: 'bg-red-100 text-red-700',
    Selected: 'bg-green-100 text-green-700'
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-md flex justify-between items-center">
      <div>
        <h3 className="font-bold text-lg">{app.company}</h3>
        <p>{app.role}</p>
        <small>{app.date}</small>
      </div>
      <div className="flex gap-4 items-center">
        <span className={`px-3 py-1 rounded-full ${colors[app.status]}`}>{app.status}</span>
        <button onClick={() => deleteApplication(app.id)} className="text-red-500">Delete</button>
      </div>
    </div>
  );
}