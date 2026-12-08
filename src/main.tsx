import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './modules/layout/RootLayout'
import Home from './modules/home/Home'
import Services from './modules/services/Services'
import ThoracicSurgery from './modules/services/ThoracicSurgery'
import MedicalTeam from './modules/team/MedicalTeam'
import PatientTestimonials from './modules/testimonials/PatientTestimonials'
import Courses from './modules/education/Courses'
import Imc from './modules/imc/Imc'
import Contact from './components/Contact'
import Ecmo from './modules/ecmo/Ecmo'
import Patient from './modules/patient/Patient'
import Events from './modules/events/Events'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'servicios', element: <Services /> },
      { path: 'servicios/cirugia-toracica', element: <ThoracicSurgery /> },
      { path: 'nosotros/equipo-medico', element: <MedicalTeam /> },
      { path: 'nosotros/testimonios', element: <PatientTestimonials /> },
      { path: 'educacion-recursos/cursos', element: <Courses /> },
      { path: 'imc', element: <Imc /> },
      { path: 'contactanos', element: <Contact /> },
      { path: 'ecmo', element: <Ecmo /> },
      { path: 'para-el-paciente', element: <Patient /> },
      { path: 'eventos', element: <Events /> },
    ],
  },
], { basename: import.meta.env.BASE_URL })

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
