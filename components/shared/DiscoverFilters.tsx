"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";

export default function DiscoverFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") ?? "");
  const subject = params.get("subject") ?? "";

  // تحديث الرابط بعد ما اليوزر يوقف كتابة نص نصف ثانية
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(params.toString());
      if (search) next.set("search", search);
      else next.delete("search");
      router.replace(`${pathname}?${next.toString()}`);
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function onSubjectChange(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set("subject", value);
    else next.delete("subject");
    router.replace(`${pathname}?${next.toString()}`);
  }

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5 w-full lg:w-auto lg:max-w-[516px]">
      <div className="flex items-center gap-2 w-full sm:flex-1 lg:flex-none lg:w-[325px] h-12 rounded-[10px] border-[0.8px] border-[#000000] py-2.5 px-[18px] bg-white">
        <Search size={24} className="text-[#111111] shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your companions...."
          className="flex-1 min-w-0 bg-transparent outline-none font-bricolage font-normal text-[16px] leading-[22px] tracking-normal placeholder:text-[#808080]"
        />
      </div>

      <div className="relative w-full sm:w-[171px] shrink-0">
        <select
          value={subject}
          onChange={(e) => onSubjectChange(e.target.value)}
          className="appearance-none w-full h-12 rounded-[10px] border-[0.8px] border-[#000000] py-2.5 pl-[18px] pr-[44px] bg-white outline-none cursor-pointer font-bricolage font-normal text-[16px] leading-[22px] tracking-normal text-[#808080]"
        >
          <option value="">All subjects</option>
          <option value="science">Science</option>
          <option value="math">Maths</option>
          <option value="language">Language</option>
          <option value="coding">Coding</option>
          <option value="history">History</option>
        </select>

        <ChevronDown
          size={20}
          strokeWidth={1.5}
          className="absolute right-[18px] top-1/2 -translate-y-1/2 text-[#000000] pointer-events-none"
        />
      </div>
    </div>
  );
}
