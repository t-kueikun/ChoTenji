"use client"

import { X, Home, ExternalLink, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContentFullScreen, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Work } from "@/lib/types"
import Link from "next/link"

interface ViewerModalProps {
  isOpen: boolean
  onClose: () => void
  work: Work
}

export function ViewerModal({ isOpen, onClose, work }: ViewerModalProps) {
  const viewUrl = work.urls.preview || work.urls.external

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContentFullScreen
        className="bg-background flex flex-col data-[state=open]:slide-in-from-bottom-10 data-[state=closed]:slide-out-to-bottom-10"
      >
        {/* Header */}
        <DialogHeader className="border-b px-6 py-4 flex-row items-center justify-between space-y-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="flex items-baseline gap-4 flex-1 min-w-0">
            <DialogTitle className="text-xl font-bold truncate tracking-tight">{work.title}</DialogTitle>
            <span className="text-sm text-muted-foreground shrink-0 font-medium">by {work.author}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/">
              <Button size="sm" variant="outline" className="gap-2 h-9 px-4 font-medium border-border/60 hover:bg-muted/50">
                <Home className="h-4 w-4" />
                ホーム
              </Button>
            </Link>
            <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full hover:bg-muted/50" onClick={onClose}>
              <X className="h-5 w-5" />
              <span className="sr-only">閉じる</span>
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="flex-1 relative overflow-hidden bg-muted">
          {viewUrl ? (
            <iframe
              src={viewUrl}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              title={work.title}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <AlertTriangle className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">プレビューが利用できません</h3>
              <p className="text-muted-foreground max-w-md">
                この作品にはプレビューURLが設定されていません。外部リンクから作品をご覧ください。
              </p>
            </div>
          )}
        </div>
      </DialogContentFullScreen>
    </Dialog>
  )
}
