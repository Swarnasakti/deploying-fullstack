import axios from "axios";

const HabitList = ({ habits, reload }) => {

  const checkin = async (id) => {
    await axios.put(`https://deploying-backend-01ol.onrender.com/checkin/${id}`);
    reload();
  };

  return (
    <div>
      {habits.map(h => (
        <div key={h._id}>
          <h3>{h.name}</h3>
          <p>Streak: {h.streak}</p>
          <button onClick={() => checkin(h._id)}>Check In</button>
        </div>
      ))}
    </div>
  );
};

export default HabitList;