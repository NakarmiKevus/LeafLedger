import { Link } from "react-router-dom";

type FeatureCardProps = {
  title: string;
  description: string;
  linkText?: string;
  to: string;
};

function FeatureCard({ title, description, linkText, to }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 bg-white p-4 rounded-xl border border-gray-300">
      <p>📊</p>

      <h3 className="font-semibold">{title}</h3>

      <p className="text-sm text-slate-700">{description}</p>

      <hr className="text-neutral-300" />

      <Link to={to} className="text-sm font-medium cursor-pointer">
        {linkText} →
      </Link>
    </div>
  );
}

export default FeatureCard;
