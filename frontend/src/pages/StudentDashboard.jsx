import React from 'react';
import GatepassForm from './GatepassForm';
import StudentHistory from './StudentHistory';

export default function StudentDashboard(){
  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Student Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GatepassForm />
        <StudentHistory />
      </div>
    </div>
  );
}
