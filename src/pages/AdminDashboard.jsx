import {
  FaUsers,
  FaCalendarCheck,
  FaUserMd,
  FaPills,
  FaBell,
} from "react-icons/fa";

export default function AdminDashboard() {
  const metrics = [
    {
      label: "Total Patients",
      value: "1,248",
      icon: <FaUsers />,
    },
    {
      label: "Today's Appointments",
      value: "86",
      icon: <FaCalendarCheck />,
    },
    {
      label: "Active Doctors",
      value: "24",
      icon: <FaUserMd />,
    },
    {
      label: "Pending Pharmacy Orders",
      value: "12",
      icon: <FaPills />,
    },
  ];

  const alerts = [
    {
      message: "5 appointments awaiting doctor confirmation",
      type: "warning",
    },
    {
      message: "3 pharmacy orders delayed over 24 hours",
      type: "danger",
    },
    {
      message: "2 doctors currently offline during scheduled hours",
      type: "danger",
    },
    {
      message: "High patient traffic detected today",
      type: "info",
    },
  ];

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">Admin Overview</h1>
        <p className="text-sm text-gray-500">
          Hospital performance and operational alerts
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-2xl font-bold text-gray-800">{item.value}</p>
            </div>
            <div className="text-3xl text-blue-600">{item.icon}</div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <FaBell className="text-red-500" />
          <h2 className="text-lg font-semibold text-gray-800">
            Alerts & Notifications
          </h2>
        </div>

        <ul className="space-y-3">
          {alerts.map((alert, index) => (
            <li
              key={index}
              className={`p-4 rounded-lg text-sm ${
                alert.type === "danger"
                  ? "bg-red-50 text-red-700"
                  : alert.type === "warning"
                    ? "bg-yellow-50 text-yellow-700"
                    : "bg-blue-50 text-blue-700"
              }`}
            >
              {alert.message}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
