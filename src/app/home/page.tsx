"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = { firstName:string; lastName:string; gender:string; age:string; status:string; income:string; email:string; phone:string; };

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (!raw) {
      router.replace("/"); // ยังไม่ล็อกอิน → กลับหน้า /
      return;
    }
    setUser(JSON.parse(raw));
  }, [router]);

  if (!user) return null; // ระหว่างเช็ก ให้ไม่เรนเดอร์อะไร (กันวูบ)

  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-2xl mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-2">ยินดีต้อนรับเข้าสู่ระบบ {user.firstName || "ผู้มาใหม่"} </h1>
      <ul className="space-y-1">
        <li><b>ชื่อ</b>: {user.firstName} {user.lastName}</li>
        <li><b>เพศ</b>: {user.gender || "-"}</li>
        <li><b>อายุ</b>: {user.age || "-"}</li>
        <li><b>สถานะ</b>: {user.status || "-"}</li>
        <li><b>รายได้</b>: {user.income || "-"}</li>
        <li><b>อีเมล</b>: {user.email || "-"}</li>
        <li><b>เบอร์</b>: {user.phone || "-"}</li>
      </ul>
    </div>
  );
}
