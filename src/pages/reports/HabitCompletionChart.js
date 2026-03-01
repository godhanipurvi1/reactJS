import { useHabits } from "../../context/HabitContext";

export default function HabitCompletionChart() {
  const { habits } = useHabits();

  return (
    <div>
      <h2>Habit Completion Chart</h2>

      {habits.map((habit) => (
        <div key={habit.id}>
          <strong>{habit.name}</strong>
          <div
            style={{
              background: "#ddd",
              height: "10px",
              width: "200px",
              marginTop: "5px",
            }}
          >
            <div
              style={{
                background: "green",
                width: `${habit.completed.length * 10}px`,
                height: "10px",
              }}
            />
          </div>
          <p>{habit.completed.length} Days Completed</p>
        </div>
      ))}
    </div>
  );
}