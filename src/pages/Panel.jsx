import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { piecesApi, authApi } from '../services/api'

function Panel() {
  const [projects, setProjects] = useState([])
  const [blocks, setBlocks] = useState([])
  const [pieces, setPieces] = useState([])
  const [selectedProject, setSelectedProject] = useState('')
  const [selectedBlock, setSelectedBlock] = useState('')
  const [realWeight, setRealWeight] = useState('')
  const [theoreticalWeight, setTheoreticalWeight] = useState('')
  const [pieceName, setPieceName] = useState('')
  const [mensaje, setMensaje] = useState('')
  const navigate = useNavigate()
  const userName = localStorage.getItem('user') || 'Usuario'
  const font = "'DM Sans', sans-serif"

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) navigate('/')
    cargarProyectos()
  }, [])

  const cargarProyectos = async () => {
    try {
      const res = await piecesApi.get('/v1/projects')
      setProjects(res.data.data)
    } catch (err) {
      console.log(err)
    }
  }

  const cargarBloques = async (projectId) => {
    setSelectedProject(projectId)
    setBlocks([])
    setSelectedBlock('')
    try {
      const res = await piecesApi.get(`/v1/projects/${projectId}/blocks`)
      setBlocks(res.data.data)
    } catch (err) {
      console.log(err)
    }
  }

  const cargarPiezas = async (blockId) => {
    setSelectedBlock(blockId)
    setPieces([])
    try {
      const res = await piecesApi.get(`/v1/blocks/${blockId}/pieces`)
      setPieces(res.data.data)
    } catch (err) {
      console.log(err)
    }
  }

  const registrarFabricacion = async (e) => {
    e.preventDefault()
    setMensaje('')
    if (!selectedProject || !selectedBlock || !pieceName || !theoreticalWeight) {
      setMensaje('error:Por favor completa todos los campos.')
      return
    }
    try {
      await piecesApi.post(`/v1/blocks/${selectedBlock}/pieces`, {
        name: pieceName,
        theoretical_weight: theoreticalWeight,
        real_weight: realWeight || null,
      })
      setMensaje('ok:Pieza registrada correctamente.')
      cargarPiezas(selectedBlock)
      setPieceName('')
      setRealWeight('')
      setTheoreticalWeight('')
    } catch (err) {
      setMensaje('error:Error al registrar la pieza.')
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

  const diff = realWeight && theoreticalWeight ? (parseFloat(realWeight) - parseFloat(theoreticalWeight)).toFixed(2) : null

  const navBtn = (active) => ({
    padding: '0.85rem 1.25rem',
    background: 'transparent',
    border: 'none',
    borderBottom: active ? '2px solid #3a3530' : '2px solid transparent',
    fontSize: '0.82rem',
    fontWeight: active ? 500 : 400,
    fontFamily: font,
    color: active ? '#2e2b27' : '#9e9890',
    cursor: 'pointer',
    marginBottom: '-1px',
  })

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
        <button style={navBtn(true)}>Registro</button>
        <button style={navBtn(false)} onClick={() => navigate('/lista')}>Lista</button>
        <button style={navBtn(false)} onClick={() => navigate('/reportes')}>Reporte</button>
      </nav>

      <main style={{ padding: '1.75rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ background: '#f7f4f0', border: '1px solid #ddd8d0', borderRadius: '4px', padding: '2rem' }}>
          <h2 style={{ margin: '0 0 1.75rem', fontSize: '0.95rem', fontWeight: 500 }}>
            Registrar pieza de fabricacion
          </h2>

          {mensaje && (
            <div style={{
              background: mensaje.startsWith('ok') ? '#eef3e8' : '#f5e8e6',
              color: mensaje.startsWith('ok') ? '#4a6b35' : '#7a3530',
              border: `1px solid ${mensaje.startsWith('ok') ? '#ccd9bf' : '#ddbfbf'}`,
              borderRadius: '3px', padding: '0.6rem 0.75rem',
              fontSize: '0.82rem', marginBottom: '1rem'
            }}>
              {mensaje.split(':')[1]}
            </div>
          )}

          <form onSubmit={registrarFabricacion}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Proyecto *</label>
                <select value={selectedProject} onChange={(e) => cargarBloques(e.target.value)} style={{
                  padding: '0.6rem 0.75rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                  fontSize: '0.88rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
                }}>
                  <option value="">— Seleccione —</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Bloque *</label>
                <select value={selectedBlock} onChange={(e) => cargarPiezas(e.target.value)} disabled={!selectedProject} style={{
                  padding: '0.6rem 0.75rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                  fontSize: '0.88rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none',
                  opacity: !selectedProject ? 0.45 : 1
                }}>
                  <option value="">— Seleccione —</option>
                  {blocks.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Nombre de la pieza *</label>
                <input type="text" value={pieceName} onChange={(e) => setPieceName(e.target.value)}
                  placeholder="Ej: Viga V-01, Columna C-02..."
                  style={{
                    padding: '0.6rem 0.75rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                    fontSize: '0.88rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
                  }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Peso teorico (kg) *</label>
                <input type="number" value={theoreticalWeight} onChange={(e) => setTheoreticalWeight(e.target.value)}
                  placeholder="0.000" step="0.001" min="0"
                  style={{
                    padding: '0.6rem 0.75rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                    fontSize: '0.88rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
                  }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Peso real (kg)</label>
                <input type="number" value={realWeight} onChange={(e) => setRealWeight(e.target.value)}
                  placeholder="Dejar vacio = Pendiente" step="0.001" min="0"
                  style={{
                    padding: '0.6rem 0.75rem', border: '1px solid #d5cfc8', borderRadius: '3px',
                    fontSize: '0.88rem', fontFamily: font, background: '#faf8f5', color: '#2e2b27', outline: 'none'
                  }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Diferencia de peso</label>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.6rem 0.75rem', borderRadius: '3px', fontSize: '0.85rem',
                  background: diff === null ? '#eae6df' : Math.abs(diff) < 1 ? '#eef3e8' : diff > 0 ? '#f5ede6' : '#f5eae6',
                  color: diff === null ? '#7a756d' : Math.abs(diff) < 1 ? '#4a6b35' : '#7a3530',
                  border: '1px solid #d5cfc8'
                }}>
                  {diff === null ? 'Sin peso real ingresado' : `${diff > 0 ? '+' : ''}${diff} kg`}
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.25rem' }}>
                <button type="button" onClick={() => { setPieceName(''); setRealWeight(''); setTheoreticalWeight('') }} style={{
                  background: 'transparent', color: '#7a756d', border: '1px solid #d5cfc8',
                  padding: '0.65rem 1.25rem', borderRadius: '3px', fontSize: '0.82rem', fontFamily: font, cursor: 'pointer'
                }}>Limpiar</button>
                <button type="submit" style={{
                  background: '#3a3530', color: '#f0ede8', border: 'none',
                  padding: '0.65rem 1.5rem', borderRadius: '3px', fontSize: '0.82rem',
                  fontFamily: font, fontWeight: 500, cursor: 'pointer'
                }}>Registrar</button>
              </div>
            </div>
          </form>

          {pieces.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 500, color: '#7a756d', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                Piezas del bloque
              </p>
              <div style={{ border: '1px solid #e8e3dc', borderRadius: '3px', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                  <thead>
                    <tr style={{ background: '#eae6df' }}>
                      {['Pieza', 'P. Teorico', 'P. Real', 'Diferencia', 'Estado'].map(h => (
                        <th key={h} style={{ padding: '0.6rem 0.85rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#7a756d', borderBottom: '1px solid #d5cfc8' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pieces.map(p => (
                      <tr key={p.id}>
                        <td style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid #e8e3dc', fontWeight: 500 }}>{p.name}</td>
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Panel