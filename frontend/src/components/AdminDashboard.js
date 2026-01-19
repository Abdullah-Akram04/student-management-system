import React from 'react';
import StudentList from './StudentList';
import StudentForm from './StudentForm';

export default function AdminDashboard(){
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-5">
          <StudentForm />
        </div>
        <div className="col-md-7">
          <StudentList />
        </div>
      </div>
    </div>
  );
}
