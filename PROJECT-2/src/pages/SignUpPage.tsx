import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const field = 'w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500';

const SignUpPage: React.FC = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', role: 'student' });
  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [key]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ id: `${form.role}-${Date.now()}`, ...form });
    navigate(`/${form.role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <form onSubmit={submit} className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-5">
        <h1 className="text-3xl font-bold text-gray-900">Create an account</h1>
        <p className="text-gray-600">Demo sign-up: details stay in this browser.</p>
        <input className={field} placeholder="Full name" value={form.name} onChange={set('name')} required aria-label="Full name" />
        <input className={field} type="email" placeholder="Email" value={form.email} onChange={set('email')} required aria-label="Email" />
        <select className={field} value={form.role} onChange={set('role')} aria-label="Role">
          <option value="student">Student</option>
          <option value="company">Company</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold rounded-lg py-3 hover:bg-blue-700">Sign up</button>
        <p className="text-sm text-gray-600">Already registered? <Link to="/login" className="text-blue-600">Choose your role</Link></p>
      </form>
    </div>
  );
};

export default SignUpPage;
