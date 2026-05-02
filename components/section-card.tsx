type SectionCardProps = {
  title: string;
  description: string;
};

export function SectionCard({ title, description }: SectionCardProps) {
  return (
    <div className="rounded-2xl border border-honey-100 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-honey-900">{title}</h3>
      <p className="mt-2 text-sm text-honey-700">{description}</p>
    </div>
  );
}
