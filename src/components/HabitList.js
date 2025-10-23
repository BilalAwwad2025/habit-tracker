import React from "react";

function HabitList({ habits, toggleDone, removeHabit }) {
  return (
    <ul>
      {habits.map((habit, index) => (
        <li key={index} style={{ marginBottom: "8px" }}>
          <input
            type="checkbox"
            checked={habit.done}
            onChange={() => toggleDone(index)}
          />
          {habit.name}
          <button 
            onClick={() => removeHabit(index)} 
            style={{ marginLeft: "10px" }}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}

export default HabitList;
