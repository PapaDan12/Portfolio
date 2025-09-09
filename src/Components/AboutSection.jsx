import React from 'react'

export default function AboutSection() {
  return (
    <section id="about" className="py-12">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-semibold">About</h2>
        <div className="mt-4 text-gray-100 dark:text-gray-100 max-w-2xl">
          <p>I’m a passionate front-end developer with skills in HTML, CSS, JavaScript, and React. I build responsive and accessible web apps.</p>
          <h3 className="mt-4 font-medium">Skills</h3>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm list-inside list-disc">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Tailwind</li>
            <li>Git</li>
            <li>GitHub</li>
            <li>Vercel</li>
          </ul>
        </div>
      </div>
    </section>
  )
}