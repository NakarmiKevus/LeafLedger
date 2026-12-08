import type { ReactNode } from "react";

type EmptyProps = {
  src?: string;

  title: string;
  description: string;
  action?: ReactNode;
};

function EmptyCard({ src, title, description, action }: EmptyProps) {
  return (
    <div className="flex flex-col gap-4 bg-white rounded-xl items-center text-center px-90 py-10 border border-gray-300">
      <div className="bg-gray-300 p-2 rounded-full">
        <img src={src} alt="icon" />
      </div>
      <p className="text-2xl font-semibold">{title}</p>
      <p className="text-l text-gray-600  ">{description}</p>
      <div className="flex gap-4">{action}</div>
    </div>
  );
}
export default EmptyCard;
