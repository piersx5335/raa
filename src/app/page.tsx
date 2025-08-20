"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const phoneRe = /^0\d{8,9}$/;
const schema = z.object({
  firstName: z.string().min(1, "กรอกชื่อ"),
  lastName: z.string().min(1, "กรอกนามสกุล"),
  gender: z.enum(["ชาย", "หญิง", "อื่นๆ", ""]).refine(v => v !== "", "เลือกเพศ"),
  age: z.string().optional().transform(v => v ?? "").refine(v => v === "" || (!Number.isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 120), "อายุ 0-120"),
  status: z.enum(["โสด", "แต่งงาน", ""]).optional().transform(v => v ?? ""),
  income: z.string().optional().transform(v => v ?? "").refine(v => v === "" || (!Number.isNaN(Number(v)) && Number(v) >= 0), "รายได้ต้อง ≥ 0"),
  email: z.string().email("อีเมลไม่ถูกต้อง").or(z.literal("")).optional().transform(v => v ?? ""),
  phone: z.string().regex(phoneRe, "เบอร์ขึ้นต้น 0 และยาว 9-10 หลัก").or(z.literal("")).optional().transform(v => v ?? ""),
});
type FormData = z.infer<typeof schema>;

export default function Home() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "", lastName: "", gender: "", age: "", status: "",
      income: "", email: "", phone: ""
    },
    mode: "onBlur",
  });

  const onSubmit = (data: FormData) => {
    localStorage.setItem("user", JSON.stringify(data)); // เก็บไว้ใช้ข้ามหน้า
    router.push("/home");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-2xl shadow grid gap-3 md:grid-cols-2 w-full max-w-2xl">
        <div>
          <h1>ahahha im here</h1>
        </div>
        <div>
          <input className="input" placeholder="ชื่อ" {...register("firstName")} />
          {errors.firstName && <p className="err">{errors.firstName.message}</p>}
        </div>
        <div>
          <input className="input" placeholder="นามสกุล" {...register("lastName")} />
          {errors.lastName && <p className="err">{errors.lastName.message}</p>}
        </div>
        <div>
          <select className="input" {...register("gender")}>
            <option value="">เลือกเพศ</option>
            <option value="ชาย">ชาย</option><option value="หญิง">หญิง</option><option value="อื่นๆ">อื่นๆ</option>
          </select>
          {errors.gender && <p className="err">{errors.gender.message}</p>}
        </div>
        <div>
          <input className="input" type="number" placeholder="อายุ" {...register("age")} />
          {errors.age && <p className="err">{errors.age.message}</p>}
        </div>
        <div>
          <select className="input" {...register("status")}>
            <option value="">สถานะ (ไม่บังคับ)</option>
            <option value="โสด">โสด</option><option value="แต่งงาน">แต่งงาน</option>
          </select>
          {errors.status && <p className="err">{errors.status.message}</p>}
        </div>
        <div>
          <input className="input" type="number" placeholder="รายได้ต่อเดือน" {...register("income")} />
          {errors.income && <p className="err">{errors.income.message}</p>}
        </div>
        <div className="md:col-span-2">
          <input className="input" type="email" placeholder="อีเมล" {...register("email")} />
          {errors.email && <p className="err">{errors.email.message}</p>}
        </div>
        <div className="md:col-span-2">
          <input className="input" placeholder="เบอร์โทร (เช่น 0812345678)" {...register("phone")} />
          {errors.phone && <p className="err">{errors.phone.message}</p>}
        </div>
        <button className="btn md:col-span-2" type="submit"> เข้าสู่ระบบ </button>
      </form>
    </main>
  );
}
