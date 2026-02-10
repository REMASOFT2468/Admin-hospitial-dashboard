import { useState } from "react";
import { FaUser, FaEdit, FaTrash, FaHistory } from "react-icons/fa";

export default function PatientManagement() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  const patients = [
    {
      id: 1,
      name: "John Doe",
      age: 34,
      gender: "Male",
      lastVisit: "2026-02-05",
      appointments: 5,
      medicalRecords: [
        {
          date: "2026-02-05",
          type: "Consultation",
          notes: "Flu symptoms, prescribed medication",
        },
        {
          date: "2025-12-20",
          type: "Lab Test",
          notes: "Blood test normal",
        },
      ],
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 28,
      gender: "Female",
      lastVisit: "2026-02-03",
      appointments: 3,
      medicalRecords: [
        {
          date: "2026-02-03",
          type: "Consultation",
          notes: "Allergy checkup",
        },
      ],
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h1 className="text-2xl font-semibold text-gray-800">
        Patient Management
      </h1>

      {/* Patient Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Age
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Gender
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Last Visit
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Appointments
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td className="px-6 py-4 flex items-center gap-2">
                  <FaUser className="text-gray-400" />
                  {patient.name}
                </td>
                <td className="px-6 py-4">{patient.age}</td>
                <td className="px-6 py-4">{patient.gender}</td>
                <td className="px-6 py-4">{patient.lastVisit}</td>
                <td className="px-6 py-4">{patient.appointments}</td>
                <td className="px-6 py-4 flex gap-3">
                  <button
                    onClick={() => setSelectedPatient(patient)}
                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <FaHistory /> View
                  </button>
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

      {/* Patient Profile Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 space-y-6 relative">
            <button
              onClick={() => setSelectedPatient(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold text-gray-800">
              {selectedPatient.name} - Profile
            </h2>

            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-sm">Age</p>
                <p className="text-gray-800">{selectedPatient.age}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Gender</p>
                <p className="text-gray-800">{selectedPatient.gender}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-sm">Last Visit</p>
                <p className="text-gray-800">{selectedPatient.lastVisit}</p>
              </div>
            </div>

            {/* Medical Records */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Medical Records
              </h3>
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {selectedPatient.medicalRecords.map((record, idx) => (
                  <li
                    key={idx}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <p className="text-gray-500 text-sm">{record.date}</p>
                    <p className="text-gray-800 font-semibold">{record.type}</p>
                    <p className="text-gray-700">{record.notes}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
