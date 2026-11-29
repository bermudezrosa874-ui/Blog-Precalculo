import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './layout/Shell'
import { Portada } from './pages/Portada'
import { References } from './pages/References'
import { Videoteca } from './pages/Videoteca'
import { Infografia } from './pages/Infografia'
import { Material } from './pages/Material'
import { Exercises } from './pages/Exercises'
import { Evaluation } from './pages/Evaluation'
import { TheoryLesson } from './pages/TheoryLesson'
import { Home } from './pages/Home'
import { Stub } from './pages/Stub'
import { HOME_PATH } from './content/navTree'

// Al recargar la página (F5 / gesto de recarga) siempre se vuelve a la portada.
const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
if (navEntry?.type === 'reload' && window.location.pathname !== '/') {
  window.history.replaceState(null, '', '/')
}

const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { index: true, element: <Portada /> },
      { path: HOME_PATH, element: <Home /> },
      { path: '/referencias', element: <References /> },
      { path: '/recursos-educativos/videoteca-educativa', element: <Videoteca /> },
      { path: '/recursos-educativos/infografia-interactiva', element: <Infografia /> },
      { path: '/recursos-educativos/material-complementario', element: <Material /> },
      { path: '/ejercicios-y-problemas/:category', element: <Exercises /> },
      { path: '/evaluacion', element: <Evaluation /> },
      { path: '/contenido-teorico/:unit/:lesson', element: <TheoryLesson /> },
      // Fases siguientes: cada ruta final se sustituirá por su vista real.
      { path: '*', element: <Stub /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
