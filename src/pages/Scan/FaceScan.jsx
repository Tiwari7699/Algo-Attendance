import React, { useState, useEffect, useRef } from "react";
import Webcam from "react-webcam";
import { CheckCircle, MapPin, Loader2, Camera } from "lucide-react";

export default function FaceScan() {
  const webcamRef = useRef(null);
  const [locationAllowed, setLocationAllowed] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [timestamp, setTimestamp] = useState("");
  const [error, setError] = useState("");

  // Example school location (Lucknow)
  const SCHOOL_LOCATION = { lat: 26.8467, lon: 80.9462 };
  const MAX_DISTANCE = 0.5; // in km

  // Utility: calculate distance between 2 GPS points
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  // GPS check
  const checkLocation = () => {
    setLocationAllowed(null);
    setError("");
    if (!navigator.geolocation) {
      setError("❌ GPS not supported on this device.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const distance = calculateDistance(
          latitude,
          longitude,
          SCHOOL_LOCATION.lat,
          SCHOOL_LOCATION.lon
        );
        setLocationAllowed(distance <= MAX_DISTANCE);
      },
      () => {
        setError("⚠️ Unable to fetch your GPS location.");
      }
    );
  };

  useEffect(() => {
    checkLocation();
  }, []);

  // Start scanning simulation
  const handleScan = () => {
    if (!locationAllowed) {
      setError("You must be inside the school premises to mark attendance.");
      return;
    }

    setScanning(true);
    setAttendanceMarked(false);
    setTimeout(() => {
      setScanning(false);
      setAttendanceMarked(true);
      setTimestamp(new Date().toLocaleString());
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8 border border-gray-100 text-center">
        {/* Header */}
        <h1 className="text-2xl font-bold text-green-700 mb-1">
          Face Scan Attendance
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Algo Warriors Smart Attendance System
        </p>

        {/* GPS Status */}
        <div className="flex items-center justify-center mb-4 space-x-2">
          <MapPin className="text-green-600" />
          <p className="text-gray-700 font-medium">Checking location...</p>
        </div>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        {locationAllowed === true && (
          <p className="text-green-600 font-semibold mb-4">
            ✅ You are inside the school premises.
          </p>
        )}
        {locationAllowed === false && (
          <p className="text-red-600 font-semibold mb-4">
            ❌ You are outside the allowed area.
          </p>
        )}

        {/* Webcam Section */}
        <div className="relative bg-gray-200 rounded-xl w-full h-64 flex items-center justify-center overflow-hidden mb-6">
          {!attendanceMarked ? (
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              className="w-full h-full object-cover"
              videoConstraints={{
                facingMode: "user",
              }}
            />
          ) : (
            <div className="flex flex-col items-center justify-center space-y-2 h-full">
              <CheckCircle className="text-green-600 w-12 h-12" />
              <p className="text-green-700 font-semibold">
                Attendance Marked Successfully!
              </p>
              <p className="text-gray-500 text-sm">{timestamp}</p>
            </div>
          )}

          {/* Overlay during scanning */}
          {scanning && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center">
              <Loader2 className="animate-spin text-green-400 w-10 h-10 mb-2" />
              <p className="text-green-100 font-medium">Scanning Face...</p>
            </div>
          )}
        </div>

        {/* Buttons */}
        {!attendanceMarked ? (
          <button
            onClick={handleScan}
            disabled={!locationAllowed}
            className={`w-full py-2 rounded-lg text-white font-medium transition ${
              locationAllowed
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Start Face Scan
          </button>
        ) : (
          <button
            onClick={() => {
              setAttendanceMarked(false);
              setError("");
              checkLocation();
            }}
            className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
          >
            Mark Another Attendance
          </button>
        )}
      </div>

      {/* Map-like pulse animation */}
      <div className="mt-6 text-center">
        <div className="w-52 h-52 bg-green-100 rounded-full animate-pulse flex items-center justify-center">
          <MapPin className="text-green-700 w-8 h-8 animate-bounce" />
        </div>
        <p className="text-gray-600 text-sm mt-2">
          {locationAllowed === null
            ? "Checking location..."
            : locationAllowed
            ? "Inside School Zone"
            : "Outside Allowed Zone"}
        </p>
      </div>
    </div>
  );
}
