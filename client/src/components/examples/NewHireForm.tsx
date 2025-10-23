import { NewHireForm } from "../NewHireForm";

export default function NewHireFormExample() {
  return (
    <div className="p-8 bg-background max-w-4xl mx-auto">
      <NewHireForm
        onSubmit={(data) => console.log("Form submitted:", data)}
        onCancel={() => console.log("Form cancelled")}
      />
    </div>
  );
}
