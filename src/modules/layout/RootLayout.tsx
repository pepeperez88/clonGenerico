import { Outlet } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { TopBackgroundProvider } from '../../context/TopBackgroundContext'
import { useTopBackground } from '../../context/TopBackgroundContext'
import TopBlueBar from '../../components/TopBlueBar'

export default function RootLayout() {
  return (
    <TopBackgroundProvider>
      <InnerLayout />
    </TopBackgroundProvider>
  )
}

function InnerLayout() {
  // must be inside provider to read the flag
  const { show } = useTopBackground()

  return (
    <>
      {show && <TopBlueBar />}
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
