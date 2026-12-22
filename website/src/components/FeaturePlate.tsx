export type FeaturePlateLine = {
  label: string
  detail: string
}

type Props = {
  kicker: string
  title: string
  lines: FeaturePlateLine[]
  footer?: string
  caption?: string
  /** Fill the grid row so a short card stays balanced beside a taller column. */
  stretch?: boolean
}

export default function FeaturePlate({
  kicker,
  title,
  lines,
  footer,
  caption,
  stretch = false,
}: Props) {
  const Tag = caption ? 'figure' : 'div'
  return (
    <Tag
      className={
        stretch
          ? 'feature-plate feature-plate-stretch'
          : 'feature-plate'
      }
    >
      <div className="feature-plate-card night">
        <p className="kicker">{kicker}</p>
        <p className="feature-plate-title">{title}</p>
        <ul className="feature-plate-list">
          {lines.map((line) => (
            <li key={line.label} className="feature-plate-row">
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-white">{line.label}</span>
                <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink-soft">{line.detail}</span>
              </span>
            </li>
          ))}
        </ul>
        {footer && <p className="feature-plate-footer">{footer}</p>}
      </div>
      {caption && <figcaption className="feature-plate-caption">{caption}</figcaption>}
    </Tag>
  )
}
