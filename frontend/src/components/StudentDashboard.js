import React, { useContext, useEffect, useState } from 'react';
import API from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

export default function StudentDashboard(){
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: ''});
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(()=> {
    setForm({ name: user?.name || '', email: user?.email || '', password: ''});
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      if (form.password) fd.append('password', form.password);
      if (file) fd.append('profilePic', file);
      const res = await API.put('/me', fd, { headers: {'Content-Type':'multipart/form-data'} });
      setMsg('Profile updated');
      setUser(res.data.user);
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <h2>Student Dashboard</h2>
      <div className="card p-3" style={{maxWidth:600}}>
        <div className="d-flex align-items-center mb-3">
          {user?.profilePic ? <img src={`http://localhost:5000${user.profilePic}`} alt="" style={{width:80,height:80,objectFit:'cover',borderRadius:8,marginRight:12}} /> : <div style={{width:80,height:80,background:'#eee',borderRadius:8, marginRight:12}} /> }
          <div>
            <h5>{user?.name}</h5>
            <div>{user?.email}</div>
          </div>
        </div>
        {msg && <div className="alert alert-info">{msg}</div>}
        <form onSubmit={submit}>
          <div className="mb-2"><input className="form-control" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
          <div className="mb-2"><input className="form-control" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
          <div className="mb-2"><input type="password" className="form-control" placeholder="New password (leave blank to keep)" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
          <div className="mb-2"><input type="file" className="form-control" onChange={e=>setFile(e.target.files[0])} /></div>
          <button className="btn btn-primary">Update Profile</button>
        </form>
      </div>
    </div>
  );
}
