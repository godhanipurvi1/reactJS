export default function Modal({ children, onClose }) {
  return (
    <div style={{ background: "#000000aa", padding: "50px" }}>
      <div style={{ background: "#fff", padding: "20px" }}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}