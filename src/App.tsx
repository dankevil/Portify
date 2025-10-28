import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './components/AuthProvider'
import { LandingPage } from './pages/LandingPage'
import { Auth } from './pages/Auth'
import { Dashboard } from './pages/Dashboard'
import { Builder } from './pages/Builder'
import { Editor } from './pages/Editor'
import { Portfolio } from './pages/Portfolio'
import { Preview } from './pages/Preview'
import { Admin } from './pages/Admin'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/u/preview" element={<Preview />} />
            <Route path="/p/:portfolioId" element={<Portfolio />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#000',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '500'
              }
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
