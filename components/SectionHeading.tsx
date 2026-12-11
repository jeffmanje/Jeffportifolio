type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="eyebrow">{number} / {label}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description && <p className="body-copy max-w-md text-sm">{description}</p>}
    </div>
  );
}