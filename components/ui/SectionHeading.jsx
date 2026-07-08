export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div>
      {eyebrow && (
        <p className="font-mono text-sm text-accent mb-4">{`// ${eyebrow.toLowerCase()}`}</p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl mb-3">{title}</h2>
      {description && <p className="text-muted max-w-xl">{description}</p>}
    </div>
  );
}
