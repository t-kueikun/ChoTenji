"use client"

import type { Work } from "@/lib/types"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, Smartphone, Heart } from "lucide-react"

interface WorkCardProps {
  work: Work
  index?: number
}

export function WorkCard({ work, index = 0 }: WorkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex flex-col gap-3 w-full"
    >
      {/* Thumbnail Container */}
      <Link href={`/work/${work.id}`} className="block relative h-full">
        {/* Frame / Border Effect + Pop Animation */}
        <div className="relative overflow-hidden aspect-[4/3] border-[3px] border-transparent transition-all duration-200 ease-out rounded-sm group-hover:border-foreground group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:shadow-[6px_6px_0px_0px_var(--foreground)]">
          <Image
            src={work.thumbnail || "/placeholder.svg"}
            alt={work.title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      {/* Metadata Footer */}
      <div className="flex justify-between items-start px-0.5">
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <Link href={`/work/${work.id}`}>
            <h3 className="text-[15px] font-bold text-foreground leading-snug group-hover:underline decoration-1 underline-offset-4 truncate pr-2">
              {work.title}
            </h3>
          </Link>
          <span className="text-[11px] font-mono text-muted-foreground/80">
            {work.createdAt.replace(/-/g, '/')}
          </span>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-3 text-muted-foreground shrink-0 pt-0.5">
          <button aria-label="Zoom" className="hover:text-foreground transition-colors">
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button aria-label="Mobile View" className="hover:text-foreground transition-colors">
            <Smartphone className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button aria-label="Favorite" className="hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
