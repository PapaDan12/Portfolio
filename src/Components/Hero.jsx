export default function Hero() {
  return (
    <section id="hero" className="pt-12 pb-8">
      <div className="max-w-5xl mx-auto px-6 grid gap-6 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Oluwadare Daniel</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-100 max-w-xl">
            Frontend developer. I build fast, accessible, responsive user interfaces.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#projects" className="px-4 py-2 rounded-2xl border">View projects</a>
            <a href="#contact" className="px-4 py-2 rounded-2xl border">Hire me</a>
            <a href="/resume.pdf" className="px-4 py-2 rounded-2xl border">Resume</a>
          </div>
        </div>
        <div className="w-full">
          <div className="rounded-2xl shadow-md p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
            <h3 className="font-semibold">Quick stats</h3>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-bold">5+</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Projects</div>
              </div>
              <div>
                <div className="text-xl font-bold">3</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Years</div>
              </div>
              <div>
                <div className="text-xl font-bold">React</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Primary</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}