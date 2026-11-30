import { useState } from 'react'
import { Navigate, Outlet, createHashRouter, RouterProvider, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { asset } from './config/env'
import { Header } from './components/Header'
import { BottomNav } from './components/BottomNav'
import { ToolsSheet } from './components/ToolsDrawer'
import LoginView from './views/LoginView'
import LibraryView from './views/LibraryView'
import GameDetailView from './views/GameDetailView'
import GameFormView from './views/GameFormView'
import SessionView from './views/SessionView'
import SettingsView from './views/SettingsView'

/** Pantalla de carga de la sesión */
function Splash() {
  return (
    <div className="ambient flex min-h-dvh flex-col items-center justify-center gap-4">
      <img src={asset('logo.png')} alt="Super Ludoteca" className="h-24 w-24 rounded-3xl shadow-lg" />
      <p className="text-lg font-extrabold tracking-tight">Super Ludoteca</p>
    </div>
  )
}

/** Layout autenticado: cabecera + contenido + barra inferior + herramientas. */
function RootLayout() {
  const { status } = useAuth()
  const location = useLocation()
  const [toolsOpen, setToolsOpen] = useState(false)

  if (status === 'loading') return <Splash />
  if (status === 'signed-out') return <LoginView />

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-40 pt-4 sm:px-6">
        {/* key por ruta: evita reutilizar formularios/fichas con estado viejo */}
        <Outlet key={location.pathname} />
      </main>
      <BottomNav onOpenTools={() => setToolsOpen(true)} />
      <ToolsSheet open={toolsOpen} onClose={() => setToolsOpen(false)} />
    </div>
  )
}

// HashRouter: obligatorio en GitHub Pages (sin servidor para el fallback de rutas)
const router = createHashRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <LibraryView /> },
      { path: 'juego/:id', element: <GameDetailView /> },
      { path: 'partida', element: <SessionView /> },
      { path: 'nuevo', element: <GameFormView /> },
      { path: 'editar/:id', element: <GameFormView /> },
      { path: 'ajustes', element: <SettingsView /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
