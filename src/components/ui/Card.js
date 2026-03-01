export default function Card({ children }) {
  return (
    <div
      style={{
        padding: "15px",
        margin: "10px 0",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      {children}
    </div>
  );
}