import { useState } from "react";
import {useSignup} from "../hooks/useSignup"

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {signUp,error,isLoading} = useSignup();

  const handleSubmit = async (e) => {
    e.preventDefault();

    signUp(email,password);
  };

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <h3>Signup Form</h3>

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

      <button disabled={isLoading}>{isLoading?"please wait...":"Sign up"}</button>
      {error&& <div className="error">{error}</div>}
    </form>
  );
};
export default Signup;
