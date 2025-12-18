import axios from "axios";
import { useState } from "react";

const HabitForm = ({ reload }) => {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("");

  const submit = async () => {
    await axios.post("https://deploying-backend-01ol.onrender.com", {
      name,
      frequency
    });
    reload();
    setName("");
    setFrequency("");
  };

  return (
    <div>
      <input
        placeholder="Habit name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Times per week"
        value={frequency}
        onChange={e => setFrequency(e.target.value)}
      />
      <button onClick={submit}>Add</button>
    </div>
  );
};

export default HabitForm;