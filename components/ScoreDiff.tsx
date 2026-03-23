interface Props {
  before: number
  after: number
  inline?: boolean
}

export default function ScoreDiff({ before, after, inline }: Props) {
  const delta = +(after - before).toFixed(1)
  const up = delta >= 0
  const dir = up ? 'up' : 'down'
  const arrow = up ? '↑' : '↓'
  const sign  = up ? '+' : ''

  if (inline) {
    return (
      <span className="score-diff">
        <span className="score-diff-before">{before}</span>
        <span className={`score-diff-arrow ${dir}`}>{arrow}</span>
        <span className={`score-diff-after ${dir}`}>{after}</span>
        <span className={`score-diff-delta ${dir}`}>{sign}{delta}</span>
      </span>
    )
  }

  return (
    <div className="score-change-block">
      <div className="scb-inner">
        <div className="scb-side">
          <div className="scb-label">Before</div>
          <div className="scb-num old">{before}</div>
        </div>
        <div className="scb-arrow">→</div>
        <div className="scb-side">
          <div className="scb-label">Now</div>
          <div className={`scb-num new ${dir}`}>{after}</div>
        </div>
      </div>
      <div className={`scb-footer ${dir}`}>
        {arrow} {up ? 'Improved' : 'Dropped'} by {Math.abs(delta)} points
      </div>
    </div>
  )
}
