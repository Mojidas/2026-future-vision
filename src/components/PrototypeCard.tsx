import { Link } from 'react-router'
import { Button } from 'gts-central-library'
import type { Prototype } from '@content'

const STATUS_LABELS: Record<Prototype['status'], string> = {
  ready: 'Ready',
  draft: 'Draft',
  archived: 'Archived',
}

const STATUS_CLASSES: Record<Prototype['status'], string> = {
  ready: 'bg-background border border-border text-foreground/80',
  draft: 'bg-background border border-border text-foreground/50',
  archived: 'bg-muted border border-border text-foreground/40',
}

interface PrototypeCardProps {
  prototype: Prototype
}

export default function PrototypeCard({ prototype }: PrototypeCardProps) {
  const { slug, name, description, status } = prototype

  return (
    <div className="border border-border bg-background p-6 ring-1 ring-ring/20 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="type-body-lg font-semibold text-foreground">{name}</h3>
        <span className={`text-xs font-medium px-2 py-0.5 shrink-0 ${STATUS_CLASSES[status]}`}>
          {STATUS_LABELS[status]}
        </span>
      </div>
      <p className="text-sm text-foreground/70 flex-1">{description}</p>
      <Link to={`/prototype/${slug}`}>
        <Button variant="primary-small" showArrow={false} className="w-full">
          Open Prototype
        </Button>
      </Link>
    </div>
  )
}
