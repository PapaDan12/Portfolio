import React from 'react'

export default function ContactSection() {
  const email = 'greattobiloba979@gmail.com'
  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const subject = encodeURIComponent(form.get('subject'))
    const body = encodeURIComponent(`Name: ${form.get('name')}\n\n${form.get('message')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-12">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-3 max-w-lg">
          <input name="name" required placeholder="Your name" className="px-3 py-2 rounded border" />
          <input name="subject" required placeholder="Subject" className="px-3 py-2 rounded border" />
          <textarea name="message" required rows="5" placeholder="Message" className="px-3 py-2 rounded border" />
          <div className="flex gap-3">
            <button type="submit" className="px-4 py-2 rounded-2xl border">Send</button>
            <a href={`mailto:${email}`} className="px-4 py-2 rounded-2xl border">Hire me</a>
          </div>
        </form>
      </div>
    </section>
  )
}