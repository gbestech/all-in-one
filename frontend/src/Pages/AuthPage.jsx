import React, { useState, useEffect } from "react";
import AuthForm from "../components/AuthForm";

const AuthPage = ({ initialMethod = "login" }) => {
  const [method, setMethod] = useState(initialMethod);

  useEffect(() => {
    setMethod(initialMethod);
  }, [initialMethod]);

  const route = method === "login" ? "/api/token/" : "/api/user/register/";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          {method === "login"
            ? "Login to Your Account"
            : "Create a New Account"}
        </h2>

        {/* Auth Form */}
        <AuthForm key={method} route={route} method={method} />

        {/* Toggle login/register */}
        <div className="text-center mt-6">
          {method === "login" ? (
            <p className="text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => setMethod("register")}
                className="text-red-600 font-semibold hover:underline"
              >
                Register
              </button>
            </p>
          ) : (
            <p className="text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => setMethod("login")}
                className="text-red-600 font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
