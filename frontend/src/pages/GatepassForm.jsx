import React, { useState } from 'react';
import API from '../api/api';

export default function GatepassForm({ onSubmitted }) {
  const [form, setForm] = useState({
    reason: '', destination: '', departAt: '', returnAt: ''
  });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/gatepass/request', form);
      setMsg('Gatepass requested');
      onSubmitted?.();
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error');
    }
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded shadow">
      <h3 className="text-lg mb-3">Request Gatepass</h3>
      <textarea required placeholder="Reason" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} className="w-full mb-2 p-2 border rounded" />
      <input required type="text" placeholder="Destination" value={form.destination} onChange={e=>setForm({...form,destination:e.target.value})} className="w-full mb-2 p-2 border rounded" />
      <label>Depart at</label>
      <input required type="datetime-local" value={form.departAt} onChange={e=>setForm({...form,departAt:e.target.value})} className="w-full mb-2 p-2 border rounded" />
      <label>Return at</label>
      <input type="datetime-local" value={form.returnAt} onChange={e=>setForm({...form,returnAt:e.target.value})} className="w-full mb-2 p-2 border rounded" />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Submit</button>
      {msg && <div className="mt-2">{msg}</div>}
    </form>
  );
}
