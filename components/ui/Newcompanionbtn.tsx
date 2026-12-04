"use client"
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

export default function Companionbtn() {
  const router = useRouter();
  function NewCompanion() {
    router.push("/Companion");
  }
  return (
    <div>
      <button
        onClick={NewCompanion}
        className="bg-[#FE5933] text-[16px] text-[#FFFFFF] w-full max-w-[362px] mx-auto h-11 rounded-[14px] py-3 px-2.5 flex items-center justify-center gap-2.5"
      >
        <Plus size={18} className="text-[#FFFFFF]" />
        Build New Companion
      </button>
    </div> 
  );
}
