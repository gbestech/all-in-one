import React, { useEffect, useState } from "react";

const Home = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    // ✅ Get username from localStorage (you should save it during login)
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  return (
    <div>
      <div className="container mx-auto mt-6 px-4">
        <h2 className="text-center mt-10 text-2xl font-bold">
          Welcome {username ? username : "Guest"} 👋
        </h2>
        <p className="text-center mt-4 text-gray-600">
          This is your personalized dashboard. Explore your products, sales, and
          settings from the sidebar.
        </p>
      </div>
    </div>
  );
};

export default Home;
