// src/components/TabNavigation.jsx
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaClipboardList,
  FaFileAlt,
  FaUserFriends,
  FaPills,
  FaChartBar,
  FaUserShield,
} from "react-icons/fa";

const tabs = [
  { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { name: "Consultations", path: "/consultations", icon: <FaClipboardList /> },
  { name: "Content", path: "/content", icon: <FaFileAlt /> },
  { name: "Patients", path: "/patients", icon: <FaUserFriends /> },
  { name: "Pharmacy", path: "/pharmacy", icon: <FaPills /> },
  { name: "Reports", path: "/reports", icon: <FaChartBar /> },
  { name: "Roles", path: "/roles", icon: <FaUserShield /> },
];

export default function TabNavigation() {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:fixed md:left-0 md:top-0 md:h-full md:w-64 bg-white border-r">
        <h2 className="text-xl font-bold p-6">Admin Panel</h2>
        <nav className="flex-1 px-4 space-y-2">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {tab.icon}
              <span>{tab.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Tabs */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t flex justify-around py-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.name}
            to={tab.path}
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? "text-blue-600" : "text-gray-500"
              }`
            }
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.name}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
