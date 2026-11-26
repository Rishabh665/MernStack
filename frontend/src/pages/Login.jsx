import { useState } from "react";
import { useLogin } from "../hooks/useLogin";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { logIn, error, isLoading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await logIn(email, password);
  };

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h3>Log in Form</h3>

      <label htmlFor="email">Email:</label>
      <input
        type="email"
        id="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />

      <label htmlFor="password">Password:</label>
      <input
        type="password"
        id="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />

      <button disabled={isLoading}>
        {isLoading ? "please wait..." : "Login"}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};
export default Login;
