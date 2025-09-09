import React from 'react'

export default function ProjectCard({ p }) {
  return (
    <article className="border rounded-2xl p-5 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-semibold">{p.title}</h4>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {p.tech.map(t => (
              <span key={t} className="px-2 py-1 rounded-lg border text-xs">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex-shrink-0 self-center flex flex-col gap-2">
          <a href={p.demo} className="px-3 py-1 rounded-lg border text-sm">Demo</a>
          <a href={p.repo} className="px-3 py-1 rounded-lg border text-sm">Code</a>
          
        </div>
      </div>
    </article>
  )
}
