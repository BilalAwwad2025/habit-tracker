import React, { useState, useEffect } from "react";
import HabitInput from "./components/HabitInput";
import HabitList from "./components/HabitList";
import HabitProgress from "./components/HabitProgress";
import HabitHistory from "./components/HabitHistory";
import "./App.css";


function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("habitHistory");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("habitHistory", JSON.stringify(history));
  }, [history]);


  // Track last visit date for daily reset
  useEffect(() => {
    const today = new Date().toLocaleDateString();
    const lastDate = localStorage.getItem("lastVisit");

    if (lastDate !== today) {
      // Reset done status for new day
      setHabits((prevHabits) =>
        prevHabits.map((habit) => ({ ...habit, done: false }))
      );
      localStorage.setItem("lastVisit", today);
    }
  }, []);

  useEffect(() => {
  const today = new Date().toLocaleDateString();
  const lastVisit = localStorage.getItem("lastVisit");

  if (lastVisit !== today) {
    setHabits(prev =>
      prev.map(habit => {
        // Check if streak should reset
        const lastDone = habit.lastDoneDate ? new Date(habit.lastDoneDate) : null;
        let updatedStreak = habit.streak;
        if (lastDone) {
          const diffDays = Math.floor((new Date() - lastDone) / (1000 * 60 * 60 * 24));
          if (diffDays > 1) updatedStreak = 0;
        }

        return {
          ...habit,
          done: false,
          streak: updatedStreak
        };
      })
    );
    localStorage.setItem("lastVisit", today);
  }
}, []);



  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Add a new habit
  const addHabit = (habit) => {
    setHabits([...habits, { ...habit, lastDoneDate: null }]);
  };

  // Toggle habit done status and update streak
  const toggleDone = (index) => {
  const todayStr = new Date().toLocaleDateString();

  setHabits(prevHabits =>
    prevHabits.map((habit, i) => {
      if (i === index) {
        let updatedStreak = habit.streak;

        if (!habit.done) {
          // User checked → increment streak
          updatedStreak += 1;
        } else {
          // User unchecked → decrement streak
          updatedStreak = Math.max(updatedStreak - 1, 0);
        }

        // Update history (live tracking)
        setHistory(prevHistory => {
          const existing = prevHistory.find(h => h.name === habit.name);
          if (existing) {
            return prevHistory.map(h =>
              h.name === habit.name ? { ...h, streak: updatedStreak } : h
            );
          } else {
            return [...prevHistory, { name: habit.name, streak: updatedStreak }];
          }
        });

        return {
          ...habit,
          done: !habit.done,
          streak: updatedStreak,
          lastDoneDate: todayStr
        };
      }
      return habit;
    })
  );
};


  // Remove a habit
  const removeHabit = (index) => {
  setHabits(prev => prev.filter((_, i) => i !== index));
  // History stays intact, no need to update here
};



  return (
    <div style={{ padding: "20px" }}>
      <h1>Daily Habit Tracker</h1>
      <HabitInput addHabit={addHabit} />

      <HabitList
        habits={habits}
        toggleDone={toggleDone}
        removeHabit={removeHabit}
      />

      <HabitProgress habits={habits} />

      <button onClick={() => setHistory([])} style={{ marginBottom: "10px" }}>
        Clear History
      </button>
      <HabitHistory habits={history} />
    </div>
  );
}

export default App;
