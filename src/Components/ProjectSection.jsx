import React from 'react'
import ProjectCard from './ProjectCard'

const projects = [
  { id: 1, title: 'CircleUp', description: 'This is a fun house Apllication where users can create, connect and share their own Reality', tech: ['React', 'Tailwind', 'Vercel'], demo: 'https://circle-up-jz7a.vercel.app/', repo: 'https://github.com/PapaDan12/CircleUp/tree/main/page' },
  { id: 2, title: 'Thoughtbot', description: 'A clone app of a previous version of the thoughtbot App', tech: ['HTML', "CSS"], demo: 'https://papadan12.github.io/thoughtbot/', repo: 'https://github.com/PapaDan12/thoughtbot' },
  { id: 3, title: 'Tobbs', description: 'A responsive webpage. It actively mimicks our regular social media apps like facebook and instagram.', tech: ['React', 'Javascript', 'Tailwind', 'Vercel'], demo: 'https://tobbs.vercel.app/', repo: 'https://github.com/PapaDan12/Tobbs' },
  { id: 4, title: 'Web Application', description: 'This a small web application where users can add, view, and remove grocery items from a list. Each items have a name and a quantity. The list is displayed on the page and automatically updated whenever the user makes a change.', tech: ['HTML', 'Javascript', 'CSS',], demo: 'https://papadan12.github.io/WebApplication/', repo: 'https://github.com/PapaDan12/WebApplication' },
  { id: 5, title: 'EduBox', status: "In Progres",  description: 'A schoolike marketplace where users can choose to register as admin or students, Each having unique properties, Students can register under any admin and pick any course of their choice, while admin can create course and admit student. To sign up or login as admin, Use the secret-key "My-admin-secret-12345" if not you will automatically be registered as student', tech: ['React', 'Tailwind', 'Vercel', 'ApiFetch: Django'], demo: 'https://school-18nj5hpuo-papadans-projects.vercel.app/', repo: 'https://github.com/PapaDan12/School'}
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-12">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <p className="mt-2 text-gray-600 dark:text-white max-w-xl">A selection of recent work.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.map(p => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}