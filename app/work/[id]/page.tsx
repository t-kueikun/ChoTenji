import { notFound } from "next/navigation"
import { mockWorks } from "@/lib/mock-data"
import { WorkDetailClient } from "@/components/work-detail-client"

interface WorkPageProps {
  params: Promise<{ id: string }>
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { id } = await params
  const work = mockWorks.find((w) => w.id === id)

  if (!work) {
    notFound()
  }

  return <WorkDetailClient work={work} />
}

export async function generateStaticParams() {
  return mockWorks.map((work) => ({
    id: work.id,
  }))
}
