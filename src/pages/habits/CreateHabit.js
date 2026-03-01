import { useState } from "react";
import { useHabits } from "../../context/HabitContext";
import { useNavigate } from "react-router-dom";

export default function CreateHabit() {
  const [name, setName] = useState("");
  const { addHabit } = useHabits();
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!name) return;
    addHabit({ name });
    navigate("/manage-habits");
  };

  return (
    <div>
      <h2>Create Habit</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Habit Name"
      />
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}