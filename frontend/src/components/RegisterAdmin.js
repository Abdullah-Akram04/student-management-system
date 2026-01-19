import React, { useState } from 'react';
import API from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

export default function RegisterAdmin(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [file, setFile] = useState(null);
  const nav = useNavigate();
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('password', form.password);
      if (file) fd.append('profilePic', file);
      await API.post('/auth/register-admin', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('Admin registered. You can login now.');
      setTimeout(()=>nav('/login'), 1000);
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Register Admin</h3>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <div className="mb-2"><label>Name</label><input className="form-control" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
        <div className="mb-2"><label>Email</label><input className="form-control" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div className="mb-2"><label>Password</label><input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <div className="mb-2"><label>Profile Pic</label><input type="file" className="form-control" onChange={e=>setFile(e.target.files[0])} /></div>
        <button className="btn btn-success">Register Admin</button>
      </form>
    </div>
  );
}
