import Button from "./Button";
import Download from "../assets/download.png";

type DashboardHeadProps = {
  title: string;
  description: string;
};

function DashboardHead({ title, description }: DashboardHeadProps) {
  return (
    <div className="flex justify-between bg-white px-6 py-4 border-b border-gray-400">
      <div className="flex flex-col">
        <p className="font-semibold text-xl tracking-wide">{title}</p>
        <p className="text-sm text-slate-700">{description}</p>
      </div>
      <div className="flex gap-4">
        <Button varient="secondary" className="flex items-center">
          Dec 2026
        </Button>
        <Button varient="secondary" className="flex gap-2 items-center">
          <img src={Download} alt="download" className="w-5 h-5" />
          Export CSV
        </Button>
      </div>
    </div>
  );
}

export default DashboardHead;
