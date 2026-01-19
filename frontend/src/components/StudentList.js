import React, { useEffect, useState } from 'react';
import API from '../api/axiosConfig';

export default function StudentList(){
  const [students, setStudents] = useState([]);
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');

  const fetch = async () => {
    try {
      const res = await API.get('/students' + (q ? `?q=${encodeURIComponent(q)}` : ''));
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=> {
    fetch();
    const h = () => fetch();
    window.addEventListener('studentsChanged', h);
    return () => window.removeEventListener('studentsChanged', h);
  }, [q]);

  const del = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await API.delete(`/students/${id}`);
      setMsg('Deleted');
      fetch();
    } catch (err) {
      setMsg('Error deleting');
    }
  };

  return (
    <div>
      <h4>Students</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <div className="mb-2 d-flex">
        <input className="form-control me-2" placeholder="Search by name" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn btn-secondary" onClick={fetch}>Search</button>
      </div>
      <table className="table table-sm">
        <thead><tr><th>Pic</th><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td style={{width:60}}>
                {s.profilePic ? <img src={`http://localhost:5000${s.profilePic}`} alt="" style={{width:50,height:50,objectFit:'cover',borderRadius:6}} /> : '—'}
              </td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={()=>del(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
