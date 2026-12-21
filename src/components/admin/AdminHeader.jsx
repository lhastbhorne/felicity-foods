import { Menu } from "lucide-react";
import { Link } from "react-router";
import { useAdminAuth } from "../../context/useAdminAuth";
import AdminNotifications from "./AdminNotifications";

export default function AdminHeader({ onMenuClick }) {
  const { user } = useAdminAuth();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#123D2B] hover:bg-gray-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <Link to="/admin" className="group">
          <h1 className="text-lg font-bold text-[#123D2B] transition group-hover:text-[#245B3E]">
            Admin Dashboard
          </h1>

          <p className="hidden text-xs text-gray-500 sm:block">
            Manage your business operations
          </p>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <AdminNotifications />

        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-gray-800">Administrator</p>

          <p className="max-w-48 truncate text-xs text-gray-500">
            {user?.email}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#123D2B] font-bold text-[#E8B85C]">
          {user?.email?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>
    </header>
  );
}
