import "./Login.css";
import { useState } from "react";
import { login } from "../../api/auth.api";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState("citizen");

  const handleLogin = async () => {
    const user = await login(mobile, role);
    localStorage.setItem("user", JSON.stringify(user));
    window.location.href =
      role === "citizen" ? "/citizen" : "/officer";
  };

  return (
    <div className="login-container">
      <h2>Government Services Portal</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="citizen">Citizen</option>
        <option value="officer">Officer</option>
      </select>

      <input
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
