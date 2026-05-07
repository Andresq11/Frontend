import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { piecesApi, authApi } from '../services/api' //

function Lista() {
  const [projects, setProjects] = useState([])
  const [allPieces, setAllPieces] = useState([])
  const [filterProject, setFilterProject] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const navigate = useNavigate()
  const font = "'DM Sans', sans-serif"
  const userName = localStorage.getItem('user') || 'Usuario'

  useEffect(() => {
    cargarProyectos()
    cargarTodasLasPiezas()
  }, [])

  const cargarProyectos = async () => {
    try {
      const res = await piecesApi.get('/v1/projects')
      setProjects(res.data.data)
    } catch (err) {
      console.log(err)
    }
  }

  const cargarTodasLasPiezas = async (project = '', status = '') => {
    try {
      const params = {}
      if (project) params.project_id = project
      if (status) params.status = status
      const res = await piecesApi.get('/v1/pieces', { params })
      setAllPieces(res.data.data)
    } catch (err) {
      console.log(err)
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
        <button style={{
          padding: '0.85rem 1.25rem', background: 'transparent', border: 'none',
          borderBottom: '2px solid #3a3530', fontSize: '0.82rem', fontWeight: 500,
          fontFamily: font, color: '#2e2b27', cursor: 'pointer', marginBottom: '-1px'
        }}>Lista</button>
        <button onClick={() => navigate('/reportes')} style={{
          padding: '0.85rem 1.25rem', background: 'transparent', border: 'none',
          borderBottom: '2px solid transparent', fontSize: '0.82rem', fontWeight: 400,
          fontFamily: font, color: '#9e9890', cursor: 'pointer', marginBottom: '-1px'
        }}>Reporte</button>
      </nav>

      <main style={{ padding: '1.75rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ background: '#f7f4f0', border: '1px solid #ddd8d0', borderRadius: '4px', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h2 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 500 }}>Lista de piezas</h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <select value={filterProject} onChange={(e) => { setFilterProject(e.target.value); cargarTodasLasPiezas(e.target.value, filterStatus) }} style={{
                padding: '0.45rem 0.65rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                fontSize: '0.8rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
              }}>
                <option value="">Todos los proyectos</option>
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); cargarTodasLasPiezas(filterProject, e.target.value) }} style={{
                padding: '0.45rem 0.65rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                fontSize: '0.8rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
              }}>
                <option value="">Todos los estados</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Fabricada">Fabricada</option>
              </select>
            </div>
          </div>

          {allPieces.length === 0 ? (
            <p style={{ color: '#b0aa9f', fontSize: '0.85rem', fontWeight: 300, textAlign: 'center', padding: '3rem' }}>No hay piezas registradas.</p>
          ) : (
            <div style={{ border: '1px solid #e8e3dc', borderRadius: '3px', overflowX: 'auto', overflowY: 'auto', maxHeight: '600px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ background: '#eae6df' }}>
                    {['Pieza', 'Proyecto', 'Bloque', 'P. Teorico', 'P. Real', 'Diferencia', 'Estado', 'Fabricado'].map(h => (
                      <th key={h} style={{ padding: '0.6rem 0.85rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#7a756d', borderBottom: '1px solid #d5cfc8', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allPieces.map(p => (
                    <tr key={p.id}>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{p.block?.project?.name ?? '—'}</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{p.block?.name ?? '—'}</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{p.theoretical_weight} kg</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{p.real_weight ? `${p.real_weight} kg` : '—'}</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300 }}>{p.weight_difference ?? '—'}</td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc' }}>
                        <span style={{
                          padding: '0.15rem 0.55rem', borderRadius: '2px', fontSize: '0.72rem', fontWeight: 500,
                          background: p.status === 'Fabricada' ? '#eef3e8' : '#f5f0e0',
                          color: p.status === 'Fabricada' ? '#4a6b35' : '#7a6535'
                        }}>{p.status}</span>
                      </td>
                      <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 300, fontSize: '0.78rem', color: '#7a756d' }}>
                        {p.manufactured_at ? new Date(p.manufactured_at).toLocaleString('es-CO') : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Lista