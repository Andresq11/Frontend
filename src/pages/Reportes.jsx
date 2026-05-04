import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { piecesApi, authApi } from '../services/api'

function Reportes() {
  const [totales, setTotales] = useState(null)
  const [pendientes, setPendientes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const font = "'DM Sans', sans-serif"
  const userName = localStorage.getItem('user') || 'Usuario'

  useEffect(() => {
    cargarReportes()
  }, [])

  const cargarReportes = async () => {
    try {
      const res1 = await piecesApi.get('/v1/reports/totals-by-status')
      setTotales(res1.data)
      const res2 = await piecesApi.get('/v1/reports/pending-by-project')
      setPendientes(res2.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const cerrarSesion = async () => {
    try {
      await authApi.post('/logout')
    } catch (err) {
      console.log(err)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      navigate('/')
    }
  }

  const total = totales ? (totales.Fabricada + totales.Pendiente) : 0

  return (
    <div style={{ minHeight: '100vh', background: '#ede9e3', fontFamily: font, color: '#2e2b27' }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

      <header style={{
        background: '#f7f4f0', borderBottom: '1px solid #ddd8d0',
        padding: '0.85rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div 
        style={{ fontSize: '1rem', fontWeight: 500 }}> Microservicios
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{
            fontSize: '0.75rem', color: '#7a756d',
            background: '#eae6df', padding: '0.2rem 0.65rem', borderRadius: '2px'
          }}>{userName}</span>
          <button onClick={cerrarSesion} style={{
            background: 'transparent', border: '1px solid #d5cfc8',
            color: '#7a756d', padding: '0.3rem 0.75rem', borderRadius: '2px',
            cursor: 'pointer', fontSize: '0.78rem', fontFamily: font
          }}>Salir</button>
        </div>
      </header>

      <nav style={{
        background: '#f7f4f0', borderBottom: '1px solid #ddd8d0',
        padding: '0 2rem', display: 'flex'
      }}>
        <button onClick={() => navigate('/panel')} style={{
          padding: '0.85rem 1.25rem', background: 'transparent', border: 'none',
          borderBottom: '2px solid transparent', fontSize: '0.82rem', fontWeight: 400,
          fontFamily: font, color: '#9e9890', cursor: 'pointer', marginBottom: '-1px'
        }}>Registro</button>
        <button onClick={() => navigate('/lista')} style={{
          padding: '0.85rem 1.25rem', background: 'transparent', border: 'none',
          borderBottom: '2px solid transparent', fontSize: '0.82rem', fontWeight: 400,
          fontFamily: font, color: '#9e9890', cursor: 'pointer', marginBottom: '-1px'
        }}>Lista</button>
        <button style={{
          padding: '0.85rem 1.25rem', background: 'transparent', border: 'none',
          borderBottom: '2px solid #3a3530', fontSize: '0.82rem', fontWeight: 500,
          fontFamily: font, color: '#2e2b27', cursor: 'pointer', marginBottom: '-1px'
        }}>Reporte</button>
      </nav>

      <main style={{ padding: '1.75rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          background: '#f7f4f0', border: '1px solid #ddd8d0',
          borderRadius: '4px', padding: '2rem'
        }}>
          <h2 style={{ margin: '0 0 1.75rem', fontSize: '0.95rem', fontWeight: 500 }}>
            Reporte de fabricacion
          </h2>

          {loading ? (
            <p style={{ color: '#b0aa9f', fontSize: '0.85rem', fontWeight: 300 }}>Generando reporte...</p>
          ) : totales && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
                <div style={{ padding: '1.25rem 1rem', borderRadius: '3px', background: '#eae6df', border: '1px solid #d5cfc8' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 300, color: '#2e2b27', lineHeight: 1, marginBottom: '0.3rem' }}>{total}</div>
                  <div style={{ fontSize: '0.72rem', color: '#7a756d', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Total piezas</div>
                </div>
                <div style={{ padding: '1.25rem 1rem', borderRadius: '3px', background: '#eef3e8', border: '1px solid #ccd9bf' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 300, color: '#2e2b27', lineHeight: 1, marginBottom: '0.3rem' }}>{totales.Fabricada}</div>
                  <div style={{ fontSize: '0.72rem', color: '#7a756d', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Fabricadas</div>
                </div>
                <div style={{ padding: '1.25rem 1rem', borderRadius: '3px', background: '#f5f0e0', border: '1px solid #ddd5b8' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 300, color: '#2e2b27', lineHeight: 1, marginBottom: '0.3rem' }}>{totales.Pendiente}</div>
                  <div style={{ fontSize: '0.72rem', color: '#7a756d', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Pendientes</div>
                </div>
              </div>

              <p style={{ fontSize: '0.72rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 1rem' }}>
                Detalle por proyecto
              </p>

              <div style={{ border: '1px solid #e8e3dc', borderRadius: '3px', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                  <thead>
                    <tr style={{ background: '#eae6df' }}>
                      {['Proyecto', 'Total', 'Fabricadas', 'Pendientes', 'Avance'].map(h => (
                        <th key={h} style={{
                          padding: '0.6rem 0.85rem', textAlign: 'left',
                          fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.04em',
                          textTransform: 'uppercase', color: '#7a756d', borderBottom: '1px solid #d5cfc8'
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pendientes.map((row, i) => {
                      const fabricadas = total - row.pendientes
                      const pct = total > 0 ? Math.round((fabricadas / total) * 100) : 0
                      return (
                        <tr key={i}>
                          <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 500 }}>{row.proyecto}</td>
                          <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{total}</td>
                          <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', color: '#4a6b35', fontWeight: 500 }}>{fabricadas}</td>
                          <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', color: '#7a6535' }}>{row.pendientes}</td>
                          <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <div style={{ background: '#ddd8d0', borderRadius: '1px', height: '4px', width: '100px', overflow: 'hidden' }}>
                                <div style={{ background: '#3a3530', height: '100%', width: `${pct}%` }}></div>
                              </div>
                              <span style={{ fontSize: '0.78rem', color: '#5a5550', fontWeight: 500 }}>{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default Reportes