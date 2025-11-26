import { Outlet } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { TopBackgroundProvider } from '../../context/TopBackgroundContext'

export default function RootLayout() {
  return (
    <TopBackgroundProvider>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </TopBackgroundProvider>
  )
}
