interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export function SectionHeading({ title, subtitle, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3 text-balance">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{subtitle}</p>}
    </div>
  )
}
