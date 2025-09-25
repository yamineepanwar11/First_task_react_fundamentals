import React from "react";
import PropTypes from "prop-types";

const Child = ({ message }) => {
const charCount = message.replace(/\s/g, "").length;
  return (
    <div className="mt-10 p-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-3xl shadow-2xl border border-gray-200">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4 tracking-wide">
        Child Component
      </h2>
      <p className="text-gray-800 mb-2 text-lg">
        <span className="font-medium">Message:</span> {message || "No message yet"}
      </p>
      <p className="text-grayā-600 text-lg font-medium">
        Character Count:{" "}
        <span className={message.length > 20 ? "text-red-500" : "text-green-600"}>
          {charCount}
        </span>
      </p>
    </div>
  );
};

Child.propTypes = {
  message: PropTypes.string.isRequired,
};

export default Child;
