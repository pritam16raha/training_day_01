'use client'

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const stories = [
  {
    date: '2024 March 17',
    title:
      'Efficient Supply Chain Assessment: Overcoming Technical Hurdles for Web Application Development',
  },
  {
    date: '2024 March 17',
    title:
      'Streamlined Integration: Interactive Brokers API with Python for Desktop Trading Application',
  },
]

export default function SuccessStories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-white text-3xl font-bold">Success Stories</h2>
        <button className="flex items-center gap-2 text-white hover:underline text-sm">
          Read all stories <ArrowRight className="w-4 h-4 text-blue-500" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {stories.map((story, idx) => (
          <div key={idx}>
            <p className="text-sm text-neutral-400">{story.date}</p>
            <h3 className="mt-2 text-white text-lg font-semibold leading-snug">
              {story.title}
            </h3>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-2 mt-6">
        <button className="bg-neutral-900 p-2 rounded-sm hover:bg-neutral-800">
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
        <button className="bg-neutral-900 p-2 rounded-sm hover:bg-neutral-800">
          <ChevronRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </section>
  )
}
