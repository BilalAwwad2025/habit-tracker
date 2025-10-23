import React from "react";

function HabitHistory({ habits }) {
  return (
    <div>
      <h3>Habit History & Streaks</h3>
      <ul>
        {habits.map((habit, index) => (
          <li key={index}>
            {habit.name} - Streak: {habit.streak} days
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HabitHistory;
