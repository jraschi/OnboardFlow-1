import { ReviewForm } from "../ReviewForm";

export default function ReviewFormExample() {
  return (
    <div className="p-8 bg-background">
      <ReviewForm
        type="30-day"
        employeeName="John Martinez"
        reviewDate={new Date(2025, 1, 15)}
        onPrint={() => console.log("Print clicked")}
      />
    </div>
  );
}
