import React, { useEffect, useRef, useState } from "react";

const ScanPage = () => {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("Waiting to start scan...");
  const [locationAllowed, setLocationAllowed] = useState(false);
  const [timestamp, setTimestamp] = useState(null);
  const streamRef = useRef(null); // store media stream

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream; // save stream reference
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access denied:", err);
        setStatus("❌ Please allow camera access to continue.");
      }
    };

    startCamera();

    // Cleanup: stop camera when leaving the page
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        console.log("Camera stopped");
      }
    };
  }, []);

  // GPS check function
  const checkLocation = () => {
    setStatus("📍 Checking location...");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const schoolLat = 26.8467;
          const schoolLng = 80.9462;
          const distance = Math.sqrt(
            Math.pow(latitude - schoolLat, 2) + Math.pow(longitude - schoolLng, 2)
          );

          if (distance < 0.05) {
            setLocationAllowed(true);
            setStatus("✅ Location verified. You are inside school area.");
          } else {
            setStatus("❌ You are outside the allowed school location.");
          }
        },
        (err) => {
          console.error(err);
          setStatus("⚠️ Unable to get your location.");
        }
      );
    } else {
      setStatus("❌ Geolocation not supported on this device.");
    }
  };

  // Simulate scan
  const handleScan = () => {
    if (!locationAllowed) {
      setStatus("⚠️ Please verify location first.");
      return;
    }
    setStatus("🔍 Scanning face...");
    setTimeout(() => {
      setTimestamp(new Date().toLocaleTimeString());
      setStatus("✅ Attendance marked successfully!");
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-50 to-white p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-2">Face Attendance</h1>
      <p className="text-gray-600 mb-6 text-center">Smart and secure attendance tracking</p>

      <div className="w-80 h-64 bg-black rounded-xl overflow-hidden shadow-md flex items-center justify-center mb-4">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex gap-3 mb-4">
        <button
          onClick={checkLocation}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Verify Location
        </button>
        <button
          onClick={handleScan}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Start Scan
        </button>
      </div>

      <p className="text-gray-800 font-medium">{status}</p>
      {timestamp && <p className="text-sm text-gray-500 mt-2">Marked at: {timestamp}</p>}
    </div>
  );
};

export default ScanPage;
