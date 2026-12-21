import { NavLink } from "react-router";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Settings,
  Store,
  LogOut,
  X,
  PackagePlus,
} from "lucide-react";

import { useAdminAuth } from "../../context/useAdminAuth";

const navigation = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    name: "Add Product",
    path: "/admin/products/new",
    icon: PackagePlus,
    end: true,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package,
    end: true,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
    end: true,
  },
];

export default function AdminSidebar({ open, onClose }) {
  const { logout } = useAdminAuth();

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-[#123D2B] text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div>
            <p className="text-lg font-bold tracking-wide">
              Felicity <span className="text-[#E8B85C]">Foods</span>
            </p>
            <p className="text-xs text-white/60">Management portal</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
            Workspace
          </p>

          {navigation.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#E8B85C] text-[#123D2B]"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={19} />
            Sign out
          </button>

          <div className="mt-4 flex items-center gap-2 px-3 text-xs text-white/40">
            <Store size={14} />A product of ASFelicity Ventures Limited.
          </div>
        </div>
      </aside>
    </>
  );
}
