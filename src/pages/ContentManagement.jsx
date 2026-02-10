import { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaBullhorn } from "react-icons/fa";

export default function ContentManagement() {
  const [showModal, setShowModal] = useState(false);

  const contents = [
    {
      id: 1,
      title: "Scheduled Maintenance",
      type: "Website Update",
      audience: "All Users",
      status: "Published",
      date: "2026-02-06",
    },
    {
      id: 2,
      title: "New Telemedicine Feature",
      type: "Announcement",
      audience: "Patients",
      status: "Draft",
      date: "2026-02-07",
    },
    {
      id: 3,
      title: "Public Holiday Clinic Hours",
      type: "Announcement",
      audience: "All Users",
      status: "Published",
      date: "2026-02-01",
    },
  ];

  const statusBadge = (status) => {
    switch (status) {
      case "Published":
        return "bg-green-100 text-green-700";
      case "Draft":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Content Management
          </h1>
          <p className="text-sm text-gray-500">
            Manage website updates and public announcements
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <FaPlus />
          Create Content
        </button>
      </div>

      {/* Content Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Title
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Audience
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {contents.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 font-medium text-gray-800 flex items-center gap-2">
                  <FaBullhorn className="text-blue-500" />
                  {item.title}
                </td>
                <td className="px-6 py-4">{item.type}</td>
                <td className="px-6 py-4">{item.audience}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusBadge(
                      item.status,
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                <td className="px-6 py-4 flex gap-3">
                  <button className="text-green-600 hover:text-green-800 flex items-center gap-1">
                    <FaEdit /> Edit
                  </button>
                  <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                    <FaTrash /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Content Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-xl p-6 space-y-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-gray-800">New Content</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                className="w-full border rounded-lg p-3"
              />

              <select className="w-full border rounded-lg p-3">
                <option value="">Content Type</option>
                <option>Announcement</option>
                <option>Website Update</option>
              </select>

              <select className="w-full border rounded-lg p-3">
                <option value="">Target Audience</option>
                <option>All Users</option>
                <option>Patients</option>
                <option>Doctors</option>
                <option>Staff</option>
              </select>

              <textarea
                rows="5"
                placeholder="Message content..."
                className="w-full border rounded-lg p-3"
              />

              <div className="flex justify-end gap-3">
                <button className="px-4 py-2 rounded-lg border">
                  Save Draft
                </button>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                  Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
