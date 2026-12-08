import type { ReactNode } from "react";

type EmptyProps = {
  icon?: string;
  title: string;
  description: string;
  action?: ReactNode;
};

function EmptyCard({ icon, title, description, action }: EmptyProps) {
  return (
    <div className="flex flex-col gap-4 bg-white rounded-xl p-4 items-center text-center px-90 py-20">
      <div className="bg-gray-300 p-2 rounded-full">
        <p className="text-2xl">{icon}</p>
      </div>
      <p className="text-2xl font-semibold">{title}</p>
      <p className="text-xl ">{description}</p>
      <div className="flex gap-4">{action}</div>
    </div>
  );
}
export default EmptyCard;
