import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function StudentHistory(){
  const [list, setList] = useState([]);

  useEffect(() => {
    (async ()=> {
      const res = await API.get('/gatepass/my');
      setList(res.data);
    })();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl mb-3">My Gatepasses</h2>
      <div className="space-y-3">
        {list.map(gp => (
          <div key={gp._id} className="bg-white p-4 rounded shadow">
            <div><strong>Reason:</strong> {gp.reason}</div>
            <div><strong>Depart:</strong> {new Date(gp.departAt).toLocaleString()}</div>
            <div><strong>Status:</strong> {gp.status}</div>
            <div><strong>Approvals:</strong>
              <ul>
                {gp.approvals.map(a => <li key={a._id}>{a.byRole}: {a.status}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
