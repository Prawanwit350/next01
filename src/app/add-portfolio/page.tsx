"use client";
import { useForm } from "react-hook-form";
import { usePortfolioStore } from "../../store/portfolioStore";
import { useState } from "react";

type FormData = {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  talent: string;
  reason: string;
  faculty: string;
  university: string;
  images: FileList;
};

export default function AddPortfolioPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const addPortfolio = usePortfolioStore((state) => state.addPortfolio);
  const [previews, setPreviews] = useState<string[]>([]);

  const onSubmit = (data: FormData) => {
    const imgs = Array.from(data.images || []).map(file => URL.createObjectURL(file));

    addPortfolio({
      id: crypto.randomUUID(),
      ...data,
      images: imgs,
    });

    reset();
    setPreviews([]);
    alert("Portfolio ถูกเพิ่มเรียบร้อยแล้ว!");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) setPreviews(Array.from(files).map(f => URL.createObjectURL(f)));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">เพิ่ม Portfolio</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">

        <div className="flex gap-4">
          <input placeholder="ชื่อ" {...register("firstName", { required: true })} className="border p-2 rounded w-1/2" />
          <input placeholder="นามสกุล" {...register("lastName", { required: true })} className="border p-2 rounded w-1/2" />
        </div>
        {errors.firstName && <span className="text-red-500">กรอกชื่อด้วย</span>}

        <input placeholder="ที่อยู่" {...register("address")} className="border p-2 rounded" />
        <input placeholder="เบอร์โทร" {...register("phone", { required: true })} className="border p-2 rounded" />
        <input placeholder="โรงเรียน" {...register("school")} className="border p-2 rounded" />
        <input type="number" step="0.01" placeholder="GPA" {...register("gpa", { required: true, min:0, max:4 })} className="border p-2 rounded" />
        <input placeholder="ความสามารถพิเศษ" {...register("talent")} className="border p-2 rounded" />
        <textarea placeholder="เหตุผล" {...register("reason")} className="border p-2 rounded" />
        <input placeholder="สาขาที่เลือก" {...register("faculty")} className="border p-2 rounded" />
        <input placeholder="มหาวิทยาลัย" {...register("university")} className="border p-2 rounded" />

        <input type="file" accept="image/*" {...register("images")} multiple onChange={handleImageChange} />
        <div className="flex gap-2 flex-wrap">
          {previews.map((src, i) => <img key={i} src={src} className="w-20 h-20 object-cover rounded" />)}
        </div>

        <button type="submit" className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition-colors mt-4">
          บันทึก
        </button>
      </form>
    </div>
  );
}
