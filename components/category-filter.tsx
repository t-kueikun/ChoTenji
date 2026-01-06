"use client"

import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const FILTERS = [
    { id: "all", label: "All Works" },
    { id: "web", label: "Web / App" },
    { id: "game", label: "Game" },
    { id: "art", label: "Art / Design" },
    { id: "video", label: "Video" },
    { id: "sound", label: "Sound" },
    { id: "tech", label: "Technology" },
]

export function CategoryFilter() {
    return (
        <div className="w-full overflow-x-auto no-scrollbar py-2">
            <div className="flex items-center gap-2 min-w-max px-1">
                {FILTERS.map((filter, i) => (
                    <button
                        key={filter.id}
                        className={cn(
                            "flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-medium transition-all",
                            i === 0
                                ? "bg-foreground text-background border-foreground"
                                : "bg-background text-foreground border-border hover:border-foreground/50 hover:bg-muted/50"
                        )}
                    >
                        {filter.label}
                        {i !== 0 && <ChevronDown className="w-3.5 h-3.5 opacity-50" />}
                    </button>
                ))}
            </div>
        </div>
    )
}
