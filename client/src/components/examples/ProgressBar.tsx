import { ProgressBar } from "../ProgressBar";

export default function ProgressBarExample() {
  return (
    <div className="p-8 bg-background space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-4">Low Progress</h3>
        <ProgressBar completed={8} total={40} />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">Medium Progress</h3>
        <ProgressBar completed={28} total={40} />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">High Progress</h3>
        <ProgressBar completed={37} total={40} />
      </div>
    </div>
  );
}
