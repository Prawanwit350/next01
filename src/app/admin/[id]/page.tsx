"use client";
import { useParams } from "next/navigation";
import { usePortfolioStore } from "../../../store/portfolioStore";

export default function StudentDetailPage() {
  const { id } = useParams();
  const portfolio = usePortfolioStore((state) => state.portfolios.find(p=>p.id===id));

  if(!portfolio) return <p>ไม่พบนักศึกษา</p>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">{portfolio.firstName} {portfolio.lastName}</h1>
      <p><span className="font-semibold">โรงเรียน:</span> {portfolio.school}</p>
      <p><span className="font-semibold">GPA:</span> {portfolio.gpa}</p>
      <p><span className="font-semibold">ที่อยู่:</span> {portfolio.address}</p>
      <p><span className="font-semibold">เบอร์โทร:</span> {portfolio.phone}</p>
      <p><span className="font-semibold">สาขาที่เลือก:</span> {portfolio.faculty}</p>
      <p><span className="font-semibold">มหาวิทยาลัย:</span> {portfolio.university}</p>
      <p><span className="font-semibold">ความสามารถพิเศษ:</span> {portfolio.talent}</p>
      <p><span className="font-semibold">เหตุผล:</span> {portfolio.reason}</p>

      {portfolio.images && portfolio.images.length>0 && (
        <div className="flex gap-2 flex-wrap mt-4">
          {portfolio.images.map((src,i)=>(
            <img key={i} src={src} className="w-32 h-32 object-cover rounded" />
          ))}
        </div>
      )}
    </div>
  );
}
