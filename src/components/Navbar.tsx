"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Add Portfolio", path: "/add-portfolio" },
  { name: "Admin", path: "/admin" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-6 p-4 bg-white shadow-md rounded-b-md">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            href={item.path}
            className={`font-medium px-2 py-1 rounded ${
              isActive
                ? "text-blue-600 underline bg-gray-100"
                : "text-gray-700 hover:text-blue-500 hover:bg-gray-50 transition-colors"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
