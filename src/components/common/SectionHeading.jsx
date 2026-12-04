export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {subtitle && <p className="sub">{subtitle}</p>}
    </>
  );
}
