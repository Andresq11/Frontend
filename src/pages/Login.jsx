import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Por favor completa todos los campos.')
      return
    }

    setLoading(true)
    try {
      const response = await authApi.post('/login', { email, password })
      localStorage.setItem('token', response.data.access_token)
      localStorage.setItem('user', response.data.user.name)
      navigate('/panel')
    } catch (err) {
      setError('Credenciales incorrectas, intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      <div style={{
        background: '#fff',
        border: 'none',
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        borderRadius: '4px',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '380px',
      }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <div 
          style={{ fontSize: '1rem', fontWeight: 500, color: '#2e2b27', marginBottom: '0.35rem' }}> Microservicios
          </div>
          <p style={{ fontSize: '0.82rem', color: '#9e9890', margin: 0 }}>Inicia sesion para continuar</p>
        </div>

        {error && (
          <div style={{
            background: '#f5e8e6',
            color: '#7a3530',
            border: '1px solid #ddbfbf',
            borderRadius: '3px',
            padding: '0.6rem 0.75rem',
            fontSize: '0.82rem',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.7rem',
              fontWeight: 500,
              color: '#7a756d',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '0.35rem'
            }}>Correo</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                border: '1px solid #d5cfc8',
                borderRadius: '3px',
                fontSize: '0.88rem',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                color: '#2e2b27',
                background: '#faf8f5',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.7rem',
              fontWeight: 500,
              color: '#7a756d',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '0.35rem'
            }}>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                border: '1px solid #d5cfc8',
                borderRadius: '3px',
                fontSize: '0.88rem',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                color: '#2e2b27',
                background: '#faf8f5',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.65rem',
              background: '#3a3530',
              color: '#f0ede8',
              border: 'none',
              borderRadius: '3px',
              fontSize: '0.82rem',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              letterSpacing: '0.04em',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? 'Ingresando...' : 'INGRESAR'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login