import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OTPVerify() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp === "1234") navigate("/dashboard"); // demo OTP
    else alert("Invalid OTP! Try 1234");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">Enter OTP</h2>
        <form onSubmit={handleVerify}>
          <input
            type="text"
            placeholder="Enter OTP"
            maxLength="4"
            className="w-full border border-gray-300 rounded-lg p-2 mb-4 text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
}
