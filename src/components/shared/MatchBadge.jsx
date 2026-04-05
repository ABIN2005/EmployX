import { Badge } from '../ui/Badge'

export function MatchBadge({ percent }) {
  const tone = percent >= 70 ? 'match' : percent >= 40 ? 'brand' : 'default'
  return (
    <Badge tone={tone} className="tabular-nums">
      {percent}% match
    </Badge>
  )
}
