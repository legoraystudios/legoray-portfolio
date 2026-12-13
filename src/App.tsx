import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stack />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="bg-ground">
        <p className="shell py-8">© {year} Legoncio</p>
      </footer>
    </>
  )
}
