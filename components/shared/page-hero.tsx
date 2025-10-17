interface PageHeroProps {
  title: string
  description?: string
  backgroundImage?: string
}

export function PageHero({ title, description, backgroundImage }: PageHeroProps) {
  return (
    <section
      className="relative pt-32 pb-20 px-6 flex items-center justify-center"
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className={`max-w-4xl mx-auto text-center ${backgroundImage ? "text-white" : ""}`}>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">{title}</h1>
        {description && (
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
