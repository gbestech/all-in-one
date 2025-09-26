import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-3xl bg-white shadow-md rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          About Us
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Welcome to <span className="font-semibold">Market</span>! We are
          committed to providing the best products and services to our
          customers. Our mission is to create a reliable, user-friendly, and
          innovative platform where customers can shop with ease and confidence.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          Our team is dedicated to continuous improvement and customer
          satisfaction. Thank you for choosing us—we look forward to serving you
          better every day.
        </p>
      </div>
    </div>
  );
};

export default About;
