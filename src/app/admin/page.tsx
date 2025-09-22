"use client";
import Link from "next/link";
import { usePortfolioStore } from "../../store/portfolioStore";
import { useState } from "react";

type SortKey = "firstName" | "gpa";

export default function AdminPage() {
  const portfolios = usePortfolioStore((state) => state.portfolios);
  const [sortKey, setSortKey] = useState<SortKey>("firstName");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sorted = [...portfolios].sort((a,b) => {
    let valA:any = a[sortKey];
    let valB:any = b[sortKey];
    if(typeof valA === "string") valA = valA.toLowerCase();
    if(typeof valB === "string") valB = valB.toLowerCase();
    if(valA<valB) return sortOrder==="asc" ? -1 :1;
    if(valA>valB) return sortOrder==="asc" ? 1 :-1;
    return 0;
  });

  const handleSort = (key:SortKey) => {
    if(sortKey===key) setSortOrder(sortOrder==="asc"?"desc":"asc");
    else { setSortKey(key); setSortOrder("asc"); }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">รายชื่อนักศึกษา</h1>
      <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2 cursor-pointer" onClick={()=>handleSort("firstName")}>
              ชื่อ {sortKey==="firstName"? (sortOrder==="asc"?"↑":"↓"):""}
            </th>
            <th className="border p-2">นามสกุล</th>
            <th className="border p-2 cursor-pointer" onClick={()=>handleSort("gpa")}>
              GPA {sortKey==="gpa"? (sortOrder==="asc"?"↑":"↓"):""}
            </th>
            <th className="border p-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sorted.map(p=>(
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="border p-2">{p.firstName}</td>
              <td className="border p-2">{p.lastName}</td>
              <td className="border p-2">{p.gpa}</td>
              <td className="border p-2 text-center">
                <Link href={`/admin/${p.id}`} className="text-blue-600 underline hover:text-blue-800">ดูรายละเอียด</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
