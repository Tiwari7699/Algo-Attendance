import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  // Sample attendance data with timestamps
  const attendanceData = [
    { date: "2025-10-01", status: "present", time: "08:30 AM" },
    { date: "2025-10-02", status: "absent", time: "-" },
    { date: "2025-10-03", status: "present", time: "08:32 AM" },
    { date: "2025-10-04", status: "present", time: "08:29 AM" },
    { date: "2025-10-05", status: "absent", time: "-" },
    { date: "2025-10-06", status: "present", time: "08:31 AM" },
    { date: "2025-10-07", status: "present", time: "08:30 AM" },
  ];

  const [selectedDate, setSelectedDate] = useState("");
  const [filteredData, setFilteredData] = useState(null);

  // Summary stats
  const totalDays = attendanceData.length;
  const presentDays = attendanceData.filter((a) => a.status === "present").length;
  const absentDays = totalDays - presentDays;

  // Bar chart
  const chartData = {
    labels: attendanceData.map((a) => a.date),
    datasets: [
      {
        label: "Attendance",
        data: attendanceData.map((a) => (a.status === "present" ? 1 : 0)),
        backgroundColor: attendanceData.map((a) =>
          a.status === "present" ? "rgba(34,197,94,0.7)" : "rgba(239,68,68,0.7)"
        ),
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Attendance Overview" },
    },
    scales: {
      y: {
        min: 0,
        max: 1,
        ticks: {
          stepSize: 1,
          callback: (value) => (value === 1 ? "Present" : "Absent"),
        },
      },
    },
  };

  // Handle search by date
  const handleSearch = () => {
    const found = attendanceData.find((a) => a.date === selectedDate);
    if (found) {
      setFilteredData(found);
    } else {
      setFilteredData({ date: selectedDate, status: "No Data", time: "-" });
    }
  };

  return (

    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-4">Attendance Dashboard</h1>

      {/* Summary Stats */}
      <div className="flex gap-6 mb-6">
        <div className="flex-1 bg-white shadow-lg rounded-xl p-4 text-center">
          <p className="text-gray-500">Total Days</p>
          <p className="text-2xl font-bold">{totalDays}</p>
        </div>
        <div className="flex-1 bg-white shadow-lg rounded-xl p-4 text-center">
          <p className="text-gray-500">Present Days</p>
          <p className="text-2xl font-bold text-green-600">{presentDays}</p>
        </div>
        <div className="flex-1 bg-white shadow-lg rounded-xl p-4 text-center">
          <p className="text-gray-500">Absent Days</p>
          <p className="text-2xl font-bold text-red-600">{absentDays}</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white shadow-lg rounded-xl p-4 mb-6">
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* Date Search */}
      <div className="bg-white shadow-lg rounded-xl p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Check Attendance by Date</h2>
        <div className="flex gap-3 items-center mb-4">
          <input
            type="date"
            className="border border-gray-300 rounded-lg px-3 py-2 w-52"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Search
          </button>
        </div>

        {filteredData && (
          <div className="bg-gray-100 p-3 rounded-lg">
            <p>
              <span className="font-semibold">Date:</span> {filteredData.date}
            </p>
            <p>
              <span className="font-semibold">Status:</span>{" "}
              <span
                className={
                  filteredData.status === "present"
                    ? "text-green-600 font-semibold"
                    : filteredData.status === "absent"
                    ? "text-red-600 font-semibold"
                    : "text-gray-600 font-semibold"
                }
              >
                {filteredData.status.toUpperCase()}
              </span>
            </p>
            <p>
              <span className="font-semibold">Time:</span> {filteredData.time}
            </p>
          </div>
        )}
      </div>

      {/* Calendar View */}
      <div className="bg-white shadow-lg rounded-xl p-4">
        <h2 className="text-xl font-semibold mb-4">Daily Attendance Calendar</h2>
        <div className="grid grid-cols-7 gap-2 text-center">
          {attendanceData.map((a, index) => (
            <div
              key={index}
              className={`p-2 rounded-lg text-white font-semibold ${
                a.status === "present"
                  ? "bg-green-500"
                  : a.status === "absent"
                  ? "bg-red-500"
                  : "bg-gray-400"
              }`}
            >
              {a.date.split("-")[2]} {/* day of month */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
