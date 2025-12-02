import React from "react";

function FormAuth({email, password, setEmail, setPassword, handleSubmit, loading}) {
  return (
    <form className="flex w-full flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Email</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-900 focus:ring-2 focus:ring-blue-900 outline-none"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Password</label>
        <div className="relative">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 text-sm focus:border-blue-900 focus:ring-2 focus:ring-blue-900 outline-none"
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"
          >
            👁️
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-900 py-3 text-center text-white font-semibold hover:bg-blue-900 transition"
      >
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
}

export default FormAuth;
