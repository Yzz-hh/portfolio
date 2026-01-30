import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

/**
 * 个人作品集 - 根组件
 * 按 PRD/TECH_DESIGN 挂载 Header、Hero、About、Projects、Contact、Footer
 */
function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Projects />
    </div>
  )
}

export default App
