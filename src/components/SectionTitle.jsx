export default function SectionTitle({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-heading mt-3">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-ink/65">{description}</p>
      )}
    </div>
  );
}
