import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Chart from 'chart.js/auto'

export default function Dashboard() {
  const lineRef    = useRef(null)
  const donutRef   = useRef(null)
  const lineChart  = useRef(null)
  const donutChart = useRef(null)
  const navigate   = useNavigate()

  const user = JSON.parse(localStorage.getItem("user") || "{}")
  const iniciales = user.Nombre
    ? user.Nombre.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?"

  const handleLogout = () => {
    localStorage.removeItem("user")
    navigate("/login")
  }

  const [datos, setDatos] = useState({
    productos: 0,
    ventas: 0,
    compras: 0,
    egresos: 0,
  })

  const [ventasMes, setVentasMes] = useState([])

  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]

  useEffect(() => {
    fetch("http://localhost:3000/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDatos(data))
      .catch(() => {})

    fetch("http://localhost:3000/api/dashboard/ventas-mes")
      .then((res) => res.json())
      .then((data) => setVentasMes(data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (lineChart.current)  lineChart.current.destroy()
    if (donutChart.current) donutChart.current.destroy()

    // Construir labels y data para la gráfica de líneas
    const labels = ventasMes.length > 0
      ? ventasMes.map(v => meses[v.mes - 1])
      : meses.slice(0, 4)

    const dataVentas = ventasMes.length > 0
      ? ventasMes.map(v => v.total)
      : [0, 0, 0, datos.ventas]

    lineChart.current = new Chart(lineRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Ventas',
          data: dataVentas,
          borderColor: '#34D399',
          backgroundColor: 'rgba(52,211,153,0.08)',
          borderWidth: 2,
          pointBackgroundColor: '#34D399',
          pointRadius: 4,
          tension: 0.4,
          fill: true,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6B7280' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6B7280' }, beginAtZero: true }
        }
      }
    })

    donutChart.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Productos', 'Ventas', 'Compras'],
        datasets: [{
          data: [datos.productos, datos.ventas, datos.compras],
          backgroundColor: ['#34D399', '#60A5FA', '#A78BFA'],
          borderWidth: 0,
          hoverOffset: 4,
        }]
      },
      options: {
        responsive: false,
        cutout: '72%',
        plugins: { legend: { display: false } }
      }
    })
  }, [datos, ventasMes])

  const total = datos.productos + datos.ventas + datos.compras

  const menu = [
    { nombre: 'Dashboard',   ruta: '/dashboard'   },
    { nombre: 'Clientes',    ruta: '/clientes'    },
    { nombre: 'Productos',   ruta: '/productos'   },
    { nombre: 'Ventas',      ruta: '/ventas'      },
    { nombre: 'Compras',     ruta: '/compras'     },
    { nombre: 'Proveedores', ruta: '/proveedores' },
  ]

  const mesActual = new Date().toLocaleString("es-CO", { month: "long", year: "numeric" })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0D1117', fontFamily: 'sans-serif' }}>

      {/* SIDEBAR */}
      <div style={{ width: 200, background: '#111827', borderRight: '1px solid rgba(255,255,255,0.06)', padding: '32px 0' }}>
        <div style={{ padding: '0 20px 24px', fontSize: 13, fontWeight: 600, color: '#34D399', letterSpacing: 1 }}>
          MENÚ
        </div>
        {menu.map((item) => {
          const activo = item.ruta === '/dashboard'
          return (
            <div
              key={item.nombre}
              onClick={() => navigate(item.ruta)}
              style={{
                padding: '10px 20px',
                fontSize: 13,
                color: activo ? '#fff' : 'rgba(255,255,255,0.4)',
                background: activo ? 'rgba(52,211,153,0.08)' : 'transparent',
                borderRight: activo ? '2px solid #34D399' : 'none',
                cursor: 'pointer',
              }}
            >
              {item.nombre}
            </div>
          )
        })}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 32 }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: '#fff', margin: 0 }}>Resumen general</h1>
            <p style={{ fontSize: 12, color: '#6B7280', margin: '4px 0 0', textTransform: 'capitalize' }}>
              {mesActual}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#a78bfa,#60a5fa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#fff' }}>
              {iniciales}
            </div>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
              {user.Nombre || "Usuario"}
            </span>
            <button
              onClick={handleLogout}
              style={{ marginLeft: 12, padding: '6px 14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 6, color: 'rgba(255,255,255,0.5)', fontSize: 12, cursor: 'pointer' }}
            >
              Salir
            </button>
          </div>
        </div>

        {/* TARJETAS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
          {[
            { label: 'Productos', value: datos.productos,                color: '#34D399', bg: '#0D2D26', border: '#1D9E75' },
            { label: 'Ventas',    value: datos.ventas,                   color: '#60A5FA', bg: '#0A1F3A', border: '#2563EB' },
            { label: 'Compras',   value: datos.compras,                  color: '#A78BFA', bg: '#1A1040', border: '#7C3AED' },
            { label: 'Egresos',   value: `$${Number(datos.egresos).toLocaleString("es-CO")}`, color: '#FCD34D', bg: '#281800', border: '#D97706' },
          ].map(card => (
            <div key={card.label} style={{ background: card.bg, border: `1px solid ${card.border}`, borderRadius: 12, padding: '18px 20px' }}>
              <div style={{ fontSize: 11, color: card.color, marginBottom: 8, fontWeight: 500 }}>{card.label}</div>
              <div style={{ fontSize: 28, fontWeight: 600, color: '#fff' }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* GRÁFICAS */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>

          {/* Líneas */}
          <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#fff', marginBottom: 16 }}>Ventas por mes</p>
            <div style={{ position: 'relative', height: 180 }}>
              <canvas ref={lineRef}></canvas>
            </div>
          </div>

          {/* Donut */}
          <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#fff', marginBottom: 16 }}>Distribución</p>
            <div style={{ position: 'relative', width: 150, height: 150, margin: '0 auto' }}>
              <canvas ref={donutRef} width="150" height="150"></canvas>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: '#fff' }}>{total}</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>total</div>
              </div>
            </div>

            {/* Leyenda donut */}
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { label: 'Productos', color: '#34D399', value: datos.productos },
                { label: 'Ventas',    color: '#60A5FA', value: datos.ventas    },
                { label: 'Compras',   color: '#A78BFA', value: datos.compras   },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} />
                    <span style={{ color: '#6B7280' }}>{item.label}</span>
                  </div>
                  <span style={{ color: '#fff', fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
