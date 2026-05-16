import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import ApplicationCard from '../components/ApplicationCard';
import ApplicationForm from '../components/ApplicationForm';
import FilterDropdown from '../components/FilterDropdown';
import { getApplications, saveApplications } from '../utils/storage';

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ company:'', role:'', date:'', status:'Applied' });

  useEffect(() => setApplications(getApplications()), []);
  useEffect(() => saveApplications(applications), [applications]);

  const addApplication = () => {
    if(!form.company || !form.role) return;
    setApplications([...applications, { ...form, id: Date.now() }]);
    setForm({ company:'', role:'', date:'', status:'Applied' });
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter(app => app.id !== id));
  };

  const filtered = filter === 'All' ? applications : applications.filter(app => app.status === filter);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Job Application Tracker</h1>
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total" value={applications.length}/>
        <StatCard title="Applied" value={applications.filter(a=>a.status==='Applied').length}/>
        <StatCard title="Interview" value={applications.filter(a=>a.status==='Interview').length}/>
        <StatCard title="Selected" value={applications.filter(a=>a.status==='Selected').length}/>
      </div>
      <ApplicationForm form={form} setForm={setForm} addApplication={addApplication}/>
      <FilterDropdown filter={filter} setFilter={setFilter}/>
      <div className="space-y-4">
        {filtered.map(app => <ApplicationCard key={app.id} app={app} deleteApplication={deleteApplication}/>)}
      </div>
    </div>
  );
}
