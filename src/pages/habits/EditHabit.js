import { useParams, useNavigate } from "react-router-dom";
import { useHabits } from "../../context/HabitContext";
import { useState } from "react";

export default function EditHabit() {
  const { id } = useParams();
  const { habits, updateHabit } = useHabits();
  const navigate = useNavigate();

  const habit = habits.find((h) => h.id === Number(id));
  const [name, setName] = useState(habit?.name || "");

  const handleUpdate = () => {
    updateHabit(Number(id), { name });
    navigate("/manage-habits");
  };

  return (
    <div>
      <h2>Edit Habit</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}