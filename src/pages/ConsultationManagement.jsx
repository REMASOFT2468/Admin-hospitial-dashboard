import { useState } from "react";
import { FaUserMd, FaComments, FaUserClock } from "react-icons/fa";

export default function ConsultationManagement() {
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  const doctors = [
    { id: 1, name: "Dr. Adams", specialty: "General Medicine" },
    { id: 2, name: "Dr. Bello", specialty: "Cardiology" },
    { id: 3, name: "Dr. Chen", specialty: "Dermatology" },
  ];

  const consultations = [
    {
      id: 101,
      patient: "John Doe",
      issue: "Fever and headache",
      status: "Waiting",
      doctor: null,
    },
    {
      id: 102,
      patient: "Jane Smith",
      issue: "Chest pain",
      status: "Active",
      doctor: "Dr. Bello",
    },
    {
      id: 103,
      patient: "Samuel Okoye",
      issue: "Skin rash",
      status: "Escalated",
      doctor: null,
    },
  ];

  const getStatusStyle = (status) => {
    if (status === "Active") return "bg-green-100 text-green-700";
    if (status === "Waiting") return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h1 className="text-2xl font-semibold text-gray-800">
        Consultation Management
      </h1>

      {/* Live Consultations Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Patient
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Issue
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Assigned Doctor
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {consultations.map((c) => (
              <tr key={c.id}>
                <td className="px-6 py-4">{c.patient}</td>
                <td className="px-6 py-4 text-gray-600">{c.issue}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(
                      c.status,
                    )}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {c.doctor || (
                    <span className="text-gray-400 italic">Unassigned</span>
                  )}
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <FaComments /> Monitor
                  </button>
                  <button
                    onClick={() => setSelectedConsultation(c)}
                    className="text-green-600 hover:text-green-800 flex items-center gap-1"
                  >
                    <FaUserMd /> Assign
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assign Doctor Modal */}
      {selectedConsultation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 space-y-6 relative">
            <button
              onClick={() => setSelectedConsultation(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-gray-800">
              Assign Doctor
            </h2>

            <p className="text-gray-600 text-sm">
              Patient:{" "}
              <span className="font-medium">
                {selectedConsultation.patient}
              </span>
            </p>

            <div className="space-y-3">
              {doctors.map((doc) => (
                <button
                  key={doc.id}
                  className="w-full flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <p className="font-medium text-gray-800">{doc.name}</p>
                    <p className="text-sm text-gray-500">{doc.specialty}</p>
                  </div>
                  <FaUserClock className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
