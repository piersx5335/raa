"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // มี user ใน localStorage = ถือว่า “ล็อกอินแล้ว”
    setLoggedIn(!!localStorage.getItem("user"));
  }, [pathname]); // เปลี่ยนหน้าแล้วเช็กใหม่

  const Item = ({href, label}:any) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        href={href}
        className={
          "px-3 py-2 rounded transition " +
          (active ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100")
        }
      >
        {label}
      </Link>
    );
  };

  const logout = () => {
    localStorage.removeItem("user");
    setLoggedIn(false);
    router.push("/"); // กลับไปหน้า “ล็อกอิน”
  };

  return (
    <header className="bg-white border-b">
      <nav className="max-w-3xl mx-auto flex items-center gap-2 p-4">
        {/* หน้า / คือฟอร์ม “ล็อกอิน/สมัคร” */}
        <Link href="/" className="px-3 py-2 rounded text-gray-700 hover:bg-gray-100">
          เริ่มต้น
        </Link>

        {/* แสดงเมนูเฉพาะตอนล็อกอินแล้ว */}
        {loggedIn && (
          <>
            {/* {item("/home", "Home")}
            {item("/account", "Account")} */}
            <Item href="/home" label="Home"/>
            <Item href="/account" label="Account"/>
            <button
              onClick={logout}
              className="ml-auto px-3 py-2 rounded text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
