"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ExternalLink, Play, Code2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Work } from "@/lib/types"
import { ViewerModal } from "@/components/viewer-modal"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface WorkDetailClientProps {
  work: Work
}

export function WorkDetailClient({ work }: WorkDetailClientProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background flex items-center justify-center p-4 md:p-8 lg:p-12">
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src={work.thumbnail || "/placeholder.svg"}
          alt=""
          fill
          className="object-cover blur-[80px] opacity-50 scale-110"
        />
        <div className="absolute inset-0 bg-white/40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* FLOAT NAV */}
      <Link href="/" className="fixed top-8 left-8 z-50">
        <Button size="icon" variant="outline" className="rounded-full h-12 w-12 bg-background/50 backdrop-blur-md border-white/20 hover:scale-110 transition-transform shadow-lg">
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </Link>

      {/* MAIN FLOATING CONTENT */}
      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center h-full">

        {/* LEFT: HERO IMAGE CARD */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 group perspective-1000"
        >
          <Image
            src={work.thumbnail || "/placeholder.svg"}
            alt={work.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          {/* Play overlay hint */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="icon" className="h-16 w-16 rounded-full bg-white/20 backdrop-blur text-white border border-white/50" onClick={() => setIsViewerOpen(true)}>
              <Play className="h-8 w-8 ml-1 fill-current" />
            </Button>
          </div>
        </motion.div>

        {/* RIGHT: INFO GLASS CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-white/60 backdrop-blur-2xl rounded-3xl p-8 md:p-10 border border-white/40 shadow-xl flex flex-col gap-8 max-h-[85vh] overflow-y-auto no-scrollbar"
        >
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge className="bg-black text-white hover:bg-black/80 px-4 py-1.5 text-sm">{work.category}</Badge>
              <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground/80">
                <Calendar className="h-4 w-4" />
                {work.createdAt.replace(/-/g, '.')}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground leading-none">
              {work.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3">
              {work.authorProfile && (
                <Avatar className="h-10 w-10 ring-2 ring-white/50">
                  <AvatarImage src={work.authorProfile.profileImage} />
                  <AvatarFallback>{work.author.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div>
                <div className="font-bold text-sm leading-tight">{work.author}</div>
                <div className="text-[11px] text-muted-foreground">{work.authorProfile?.class || "N High School"}</div>
              </div>
            </div>
          </div>

          <Separator className="bg-black/5" />

          {/* Desc */}
          <p className="text-lg leading-relaxed text-muted-foreground">
            {work.description}
          </p>

          {/* Actions */}
          <div className="flex gap-4">
            <Button
              size="lg"
              className="flex-1 h-14 rounded-xl text-base font-bold shadow-lg bg-black hover:bg-black/80 text-white gap-2 transition-transform hover:-translate-y-0.5"
              onClick={() => setIsViewerOpen(true)}
            >
              <Play className="h-5 w-5 fill-current" />
              DEMO VIEW
            </Button>
            {work.urls.external && (
              <Button size="lg" variant="outline" className="h-14 w-14 rounded-xl border-black/10 bg-transparent hover:bg-white/50" asChild>
                <a href={work.urls.external} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-5 w-5" />
                </a>
              </Button>
            )}
          </div>

          {/* Tags & Tech */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap gap-2">
              {work.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/50 border border-white/60 text-xs font-bold rounded-full text-foreground/70">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {work.techStack.map(tech => (
                <div key={tech} className="flex items-center gap-1.5 opacity-60">
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="text-xs font-mono font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <ViewerModal isOpen={isViewerOpen} onClose={() => setIsViewerOpen(false)} work={work} />
    </div>
  )
}
