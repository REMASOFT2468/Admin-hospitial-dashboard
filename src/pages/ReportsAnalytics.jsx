import {
  FaMoneyBillWave,
  FaUsers,
  FaStethoscope,
  FaChartLine,
} from "react-icons/fa";

export default function ReportsAnalytics() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "₦12,450,000",
      change: "+18.2%",
      icon: <FaMoneyBillWave />,
      color: "text-green-600",
    },
    {
      title: "Active Patients",
      value: "3,284",
      change: "+9.4%",
      icon: <FaUsers />,
      color: "text-blue-600",
    },
    {
      title: "Consultations",
      value: "1,142",
      change: "+12.1%",
      icon: <FaStethoscope />,
      color: "text-purple-600",
    },
    {
      title: "Service Utilization",
      value: "78%",
      change: "+6.7%",
      icon: <FaChartLine />,
      color: "text-orange-600",
    },
  ];

  const utilizationData = [
    {
      service: "Doctor Appointments",
      usage: 420,
      status: "High",
    },
    {
      service: "Pharmacy Orders",
      usage: 310,
      status: "Medium",
    },
    {
      service: "Telemedicine",
      usage: 265,
      status: "Growing",
    },
    {
      service: "Lab Requests",
      usage: 180,
      status: "Low",
    },
  ];

  const statusStyle = (status) => {
    switch (status) {
      case "High":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-blue-100 text-blue-700";
      case "Growing":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Reports & Analytics
        </h1>
        <p className="text-sm text-gray-500">
          Revenue, engagement, and service utilization insights
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{item.title}</p>
              <h2 className="text-2xl font-bold text-gray-800">{item.value}</h2>
              <p className="text-sm text-green-600">{item.change}</p>
            </div>
            <div
              className={`text-3xl ${item.color} bg-gray-100 p-3 rounded-full`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Monthly Revenue Trend
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Visual analytics (connect to chart library or backend data)
        </p>

        <div className="h-48 flex items-center justify-center border border-dashed rounded-lg text-gray-400">
          Chart Component Placeholder
        </div>
      </div>

      {/* Service Utilization Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Service
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Usage Count
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {utilizationData.map((item, index) => (
              <tr key={index}>
                <td className="px-6 py-4 font-medium text-gray-800">
                  {item.service}
                </td>
                <td className="px-6 py-4 text-gray-600">{item.usage}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusStyle(
                      item.status,
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
