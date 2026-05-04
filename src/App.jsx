import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Panel from './pages/Panel'
import Lista from './pages/Lista'
import Reportes from './pages/Reportes'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/panel" element={
          <ProtectedRoute>
            <Panel />
          </ProtectedRoute>
        } />
        <Route path="/lista" element={
          <ProtectedRoute>
            <Lista />
          </ProtectedRoute>
        } />
        <Route path="/reportes" element={
          <ProtectedRoute>
            <Reportes />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App