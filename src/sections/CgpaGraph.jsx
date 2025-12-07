import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { semester: "1st", cgpa: 6.30 },
  { semester: "2nd", cgpa: 7.38 },
  { semester: "3rd", cgpa: 7.71 },
  { semester: "4th", cgpa: 7.39 },
  { semester: "5th", cgpa: 8.13 },
  { semester: "6th", cgpa: 8.33 },
];

const CgpaGraph = () => {
  return (
    <section
      className="mt-20 md:mt-30 py-10 px-4 sm:px-6 md:px-8 text-white"
      id="cgpa"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">
          My Academic Performance
        </h2>

        {/* Graph Container */}
        <div className="w-full h-64 sm:h-72 md:h-80 bg-white/5 backdrop-blur-md rounded-2xl p-2 sm:p-4 shadow-lg">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
              <XAxis dataKey="semester" stroke="#D1D5DB" tick={{ fontSize: 12 }} />
              <YAxis domain={[6.5, 8]} stroke="#D1D5DB" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1F2937",
                  borderRadius: "10px",
                  border: "none",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="cgpa"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: "#60A5FA", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Caption */}
        <p className="mt-4 sm:mt-6 text-gray-400 text-xs sm:text-sm">
          Consistent performance through all semesters of B.Tech in Information Technology.
        </p>
      </div>
    </section>
  );
};

export default CgpaGraph;
