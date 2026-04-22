import { Hero } from './components/Hero/Hero'
import { Navigation } from './components/Navigation/Navigation'
import { ProjectSection } from './components/Projects/ProjectSection'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './theme/useTheme'

function App() {
  const { mode, toggle } = useTheme()

  return (
    <div className="min-h-[100svh] bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <Navigation brand="飞天" />

      <div className="fixed right-6 top-6 z-40 sm:right-10 sm:top-10">
        <ThemeToggle mode={mode} onToggle={toggle} />
      </div>

      <Hero
        name="飞天"
        role="你的职业 / Title"
        tagline="用一句话介绍你自己：你擅长什么、你关注什么、你能为谁提供价值。"
        ctaHref="#projects"
        ctaLabel="查看项目"
        theme={mode}
      />

      <main className="mx-auto w-full max-w-5xl px-6 pb-24 sm:px-10">
        <ProjectSection />

        <section
          id="contact"
          aria-label="Contact"
          className="scroll-mt-20 border-t border-zinc-200 pt-16 mt-16 dark:border-zinc-800"
        >
          <h2 className="text-2xl font-semibold tracking-tight">联系我</h2>
          <p className="mt-3 max-w-2xl text-zinc-700 dark:text-zinc-200">
            这里将展示联系方式（占位内容）。
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
