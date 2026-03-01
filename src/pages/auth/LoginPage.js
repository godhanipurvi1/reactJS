import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <div>
      <h2>Login</h2>
      <Link to="/dashboard">Login Now</Link>
      <br />
      <Link to="/reset">Forgot Password?</Link>
    </div>
  );
}