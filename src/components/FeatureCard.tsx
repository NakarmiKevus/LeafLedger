type FeatureCardProps = {
  title: string;
  description: string;
  linkText?: string;
};

function FeatureCard({ title, description, linkText }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 bg-white p-4 rounded-xl border border-gray-300">
      <p>📊</p>

      <h3 className="font-semibold">{title}</h3>

      <p className="text-sm text-slate-700">{description}</p>

      <hr className="text-neutral-300" />

      <p className="text-sm font-medium cursor-pointer">{linkText} →</p>
    </div>
  );
}

export default FeatureCard;
