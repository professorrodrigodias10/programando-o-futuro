// Projeto Programando o Futuro - Starter com logo + favicon

// -------------------------
// src/App.jsx
// -------------------------
import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from './firebase'
import logo from '/Logo Novo Programando o Futuro 2023 NOVO.png'

function App() {
  const [user, loading] = useAuthState(auth)

  if (loading) return <div className="p-6">Carregando...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3">
            <img src={logo} alt="Logo Projeto Programando o Futuro" className="h-12" />
            <span className="text-2xl font-semibold">Projeto Programando o Futuro</span>
          </Link>
          <nav>
            <Link to="/" className="mr-4">Home</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="mr-4">Painel</Link>
                <button onClick={() => auth.signOut()}>Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" className="mr-4">Entrar</Link>
                <Link to="/signup">Cadastrar</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={user ? <DashboardRouter user={user} /> : <Navigate to="/login" />} />
          <Route path="/teacher" element={user ? <TeacherDashboard user={user} /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  )
}

function DashboardRouter({ user }) {
  const isTeacher = user.email && user.email.endsWith('@school.edu')
  return isTeacher ? <TeacherDashboard user={user} /> : <StudentDashboard user={user} />
}

export default App

// -------------------------
// public/index.html (trecho)
// -------------------------
// Dentro da <head>, adicionar:
// <link rel="icon" type="image/png" href="/Logo Novo Programando o Futuro 2023 NOVO.png" />
