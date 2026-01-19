import React, { useState } from 'react';
import API from '../api/axiosConfig';

export default function StudentForm(){
  const [form, setForm] = useState({ name:'', email:'', password:''});
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('password', form.password);
      if (file) fd.append('profilePic', file);
      const res = await API.post('/students', fd, { headers: {'Content-Type':'multipart/form-data'} });
      setMsg('Student created');
      setForm({ name:'', email:'', password:''});
      window.dispatchEvent(new Event('studentsChanged'));
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <h4>Add Student</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <div className="mb-2"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
        <div className="mb-2"><input className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div className="mb-2"><input type="password" className="form-control" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <div className="mb-2"><input type="file" className="form-control" onChange={e=>setFile(e.target.files[0])} /></div>
        <button className="btn btn-primary">Create</button>
      </form>
    </div>
  );
}
