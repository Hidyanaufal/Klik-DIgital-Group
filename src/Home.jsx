import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import News from './pages/News'


function Home() {
  return (
    <>
    <Navbar />
    <Dashboard />
    <News />
    <Footer />
    </>
  )
}

export default Home