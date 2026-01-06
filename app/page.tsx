"use client"

import { WorkCard } from "@/components/work-card"
import { mockWorks } from "@/lib/mock-data"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main className="container max-w-[1100px] mx-auto px-6 py-24 md:px-10">
        {/* Simple Top Left Title */}
        <div className="fixed top-6 left-6 md:top-8 md:left-10 z-[100]">
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter text-foreground bg-background/50 backdrop-blur-sm px-2 py-1 rounded-md">
            N高超展示会2026
          </h1>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {mockWorks.map((work, i) => (
            <WorkCard key={work.id} work={work} index={i} />
          ))}
        </div>
      </main>
    </div>
  )
}
