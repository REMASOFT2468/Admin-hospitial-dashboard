import { useState } from "react";
import { FaPills, FaCheckCircle, FaTimesCircle, FaBoxes } from "react-icons/fa";

export default function PharmacyManagement() {
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  const inventory = [
    {
      id: 1,
      name: "Paracetamol",
      category: "Analgesic",
      stock: 120,
    },
    {
      id: 2,
      name: "Amoxicillin",
      category: "Antibiotic",
      stock: 18,
    },
    {
      id: 3,
      name: "Insulin",
      category: "Hormone",
      stock: 5,
    },
  ];

  const prescriptions = [
    {
      id: "RX-001",
      patient: "John Doe",
      doctor: "Dr. Adams",
      drug: "Amoxicillin",
      status: "Pending",
    },
    {
      id: "RX-002",
      patient: "Jane Smith",
      doctor: "Dr. Bello",
      drug: "Paracetamol",
      status: "Approved",
    },
  ];

  const orders = [
    {
      id: "ORD-101",
      patient: "Jane Smith",
      drug: "Paracetamol",
      status: "Processing",
    },
    {
      id: "ORD-102",
      patient: "Mark Lee",
      drug: "Insulin",
      status: "Ready",
    },
  ];

  const stockStatus = (stock) =>
    stock < 10
      ? "bg-red-100 text-red-700"
      : stock < 30
        ? "bg-yellow-100 text-yellow-700"
        : "bg-green-100 text-green-700";

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-10">
      <h1 className="text-2xl font-semibold text-gray-800">
        Pharmacy Management
      </h1>

      {/* Drug Inventory */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Drug Inventory
        </h2>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Drug
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Stock
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventory.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <FaPills className="text-blue-500" />
                    {item.name}
                  </td>
                  <td className="px-6 py-4">{item.category}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${stockStatus(
                        item.stock,
                      )}`}
                    >
                      {item.stock} units
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Prescription Validation */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Prescription Validation
        </h2>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Prescription ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Doctor
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Drug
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
              {prescriptions.map((rx) => (
                <tr key={rx.id}>
                  <td className="px-6 py-4">{rx.id}</td>
                  <td className="px-6 py-4">{rx.patient}</td>
                  <td className="px-6 py-4">{rx.doctor}</td>
                  <td className="px-6 py-4">{rx.drug}</td>
                  <td className="px-6 py-4">{rx.status}</td>
                  <td className="px-6 py-4 flex gap-3">
                    <button className="text-green-600 hover:text-green-800 flex items-center gap-1">
                      <FaCheckCircle /> Approve
                    </button>
                    <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                      <FaTimesCircle /> Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Order Processing */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Order Processing & Fulfillment
        </h2>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  Drug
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
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4">{order.id}</td>
                  <td className="px-6 py-4">{order.patient}</td>
                  <td className="px-6 py-4">{order.drug}</td>
                  <td className="px-6 py-4">{order.status}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                      <FaBoxes /> Mark Fulfilled
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
