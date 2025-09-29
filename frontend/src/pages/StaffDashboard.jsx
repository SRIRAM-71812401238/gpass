import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function StaffDashboard(){
  const [pending, setPending] = useState([]);

  useEffect(()=> {
    (async()=>{
      const res = await API.get('/gatepass/pending');
      setPending(res.data);
    })();
  }, []);

  const handle = async (id, action) => {
    const comment = prompt('Add comment (optional):') || '';
    await API.post(`/gatepass/approve/${id}`, { action, comment });
    setPending(p => p.filter(x => x._id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Staff Approvals</h1>
      {pending.length === 0 && <div>No pending requests</div>}
      <div className="space-y-3">
        {pending.map(gp => (
          <div key={gp._id} className="bg-white p-4 rounded shadow">
            <div><strong>Student:</strong> {gp.studentSnapshot?.name} ({gp.studentSnapshot?.rollNumber})</div>
            <div><strong>Reason:</strong> {gp.reason}</div>
            <div className="mt-2">
              <button onClick={()=>handle(gp._id,'approved')} className="mr-2 px-3 py-1 bg-green-600 text-white rounded">Approve</button>
              <button onClick={()=>handle(gp._id,'rejected')} className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
