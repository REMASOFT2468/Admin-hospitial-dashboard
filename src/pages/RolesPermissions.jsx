import { useState } from "react";
import { FaUserShield, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

export default function RolesPermissions() {
  const [showModal, setShowModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const permissionsList = [
    "View Patients",
    "Edit Medical Records",
    "Manage Appointments",
    "Validate Prescriptions",
    "Manage Pharmacy",
    "Manage Payments",
    "Manage Content",
    "Manage Staff",
  ];

  const roles = [
    {
      id: 1,
      name: "Super Admin",
      description: "Full system access",
      permissions: permissionsList,
      status: "Active",
    },
    {
      id: 2,
      name: "Doctor",
      description: "Consultations and medical records",
      permissions: [
        "View Patients",
        "Edit Medical Records",
        "Manage Appointments",
      ],
      status: "Active",
    },
    {
      id: 3,
      name: "Pharmacist",
      description: "Prescription and drug management",
      permissions: ["Validate Prescriptions", "Manage Pharmacy"],
      status: "Active",
    },
  ];

  const openEditor = (role) => {
    setSelectedRole(role);
    setShowModal(true);
  };

  const statusBadge = (status) =>
    status === "Active"
      ? "bg-green-100 text-green-700"
      : "bg-gray-100 text-gray-600";

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Roles & Permissions
          </h1>
          <p className="text-sm text-gray-500">
            Control staff access across the system
          </p>
        </div>

        <button
          onClick={() => openEditor(null)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <FaPlus />
          New Role
        </button>
      </div>

      {/* Roles Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Role
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Description
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Permissions
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {roles.map((role) => (
              <tr key={role.id}>
                <td className="px-6 py-4 font-medium text-gray-800 flex items-center gap-2">
                  <FaUserShield className="text-blue-500" />
                  {role.name}
                </td>
                <td className="px-6 py-4 text-gray-600">{role.description}</td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {role.permissions.length} permissions
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusBadge(
                      role.status,
                    )}`}
                  >
                    {role.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button
                    onClick={() => openEditor(role)}
                    className="text-green-600 hover:text-green-800 flex items-center gap-1"
                  >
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

      {/* Role Editor Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-xl p-6 space-y-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-gray-800">
              {selectedRole ? "Edit Role" : "Create Role"}
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Role name"
                defaultValue={selectedRole?.name}
                className="w-full border rounded-lg p-3"
              />

              <textarea
                rows="2"
                placeholder="Role description"
                defaultValue={selectedRole?.description}
                className="w-full border rounded-lg p-3"
              />

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Permissions
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {permissionsList.map((perm) => (
                    <label
                      key={perm}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={selectedRole?.permissions.includes(
                          perm,
                        )}
                      />
                      {perm}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button className="px-4 py-2 rounded-lg border">Cancel</button>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                  Save Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
