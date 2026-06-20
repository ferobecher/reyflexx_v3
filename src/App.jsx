import Nav from './components/Nav'
import Hero from './components/Hero'
import Team from './components/Team'
import Services from './components/Services'
import Projektovanie from './components/Projektovanie'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Team />
        <Services />
        <Projektovanie />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
