import React, { useState, useContext } from 'react';
import API from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: ''});
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      login(res.data);
      nav('/');
    } catch (error) {
      setErr(error?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Login</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <div className="mb-2">
          <label>Email</label>
          <input className="form-control" value={form.email} onChange={e => setForm({...form,email:e.target.value})} />
        </div>
        <div className="mb-2">
          <label>Password</label>
          <input type="password" className="form-control" value={form.password} onChange={e => setForm({...form,password:e.target.value})} />
        </div>
        <button className="btn btn-primary">Login</button>
        <a className="btn btn-link" href="/register-admin">Register Admin</a>
      </form>
    </div>
  );
}
