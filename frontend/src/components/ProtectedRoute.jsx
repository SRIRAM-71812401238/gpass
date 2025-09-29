import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import API from '../api/api';

export default function ProtectedRoute({ children, roles }) {
  const [auth, setAuth] = useState({ loading: true, ok: false, user: null });

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get('/auth/me');
        setAuth({ loading: false, ok: true, user: res.data });
      } catch (err) {
        setAuth({ loading: false, ok: false, user: null });
      }
    })();
  }, []);

  if (auth.loading) return <div>Loading...</div>;
  if (!auth.ok) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(auth.user.role)) return <div className="p-6">Access denied</div>;
  return children;
}
