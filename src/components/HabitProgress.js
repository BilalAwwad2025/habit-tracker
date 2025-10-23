import React from "react";

function HabitProgress({ habits }) {
  if (habits.length === 0) return <p>No habits added yet.</p>;
  const doneCount = habits.filter((h) => h.done).length;
  const progress = Math.round((doneCount / habits.length) * 100);

  return (
    <div>
      <p>Daily Progress: {progress}%</p>
      <progress value={doneCount} max={habits.length}></progress>
    </div>
  );
}

export default HabitProgress;
