import React, { useState } from "react";

function HabitInput({ addHabit }) {
  const [habitName, setHabitName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!habitName) return;
    addHabit({ 
      name: habitName, 
      done: false, 
      dateAdded: new Date().toLocaleDateString(), 
      streak: 0 
    });
    setHabitName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter habit"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
      />
      <button type="submit" >Add Habit</button>
    </form>
  );
}

export default HabitInput;
