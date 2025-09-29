import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function SecurityDashboard(){
  const [approved, setApproved] = useState([]);
  useEffect(()=> {
    (async()=>{
      const res = await API.get('/gatepass/pending');
      setApproved(res.data.filter(gp => gp.status === 'approved'));
    })();
  }, []);

  const verify = async (id, type) => {
    await API.post(`/gatepass/verify/${id}`, { type });
    setApproved(prev=>prev.filter(x=>x._id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Security - Verify</h1>
      <div className="space-y-3">
        {approved.map(gp => (
          <div key={gp._id} className="bg-white p-4 rounded shadow">
            <div><strong>Student:</strong> {gp.studentSnapshot?.name}</div>
            <div><strong>Depart:</strong> {new Date(gp.departAt).toLocaleString()}</div>
            <div className="mt-2">
              <button className="mr-2 px-3 py-1 bg-blue-600 text-white rounded" onClick={()=>verify(gp._id,'exit')}>Mark Exit</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={()=>verify(gp._id,'entry')}>Mark Entry</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
