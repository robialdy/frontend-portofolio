import React, { useState } from "react";
import FormAuth from "../../components/FormAuth";
import { loginUser } from "../../../services/authService";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(email, password);

      const token = res.data.data;
      localStorage.setItem("token", token);

      alert("Login berhasil!");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error(error);
      alert("Email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full min-h-screen flex-col items-center justify-center gap-10 px-5 lg:flex-row lg:gap-20 bg-gray-50">
      <div className="w-88 rounded-2xl bg-white shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-blue-900 mb-5">Login</h2>

        <FormAuth
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          handleSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default Login;
