import React, { useEffect, useState } from "react";
import axios from "axios";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";

const App = () => {
  const [habits, setHabits] = useState([]);

  const loadHabits = async () => {
    const res = await axios.get("https://deploying-backend-01ol.onrender.com");
    setHabits(res.data);
  };

  useEffect(() => {
    loadHabits();
  }, []);

  return (
    <div>
      <h1>Habit Tracker</h1>
      <HabitForm reload={loadHabits} />
      <HabitList habits={habits} reload={loadHabits} />
    </div>
  );
};

export default App;