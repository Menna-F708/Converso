import React from 'react'

export default function Companionbuilder() {
    const label = "text-[13px] font-medium";
    const input =
      "h-12 w-full rounded-[10px] border-[0.8px] border-black bg-white px-[18px] py-[10px] text-[13px] text-black outline-none placeholder:text-neutral-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600";

    const select = `${input} appearance-none pr-11 cursor-pointer`;
    const arrow =
      "pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2";

    
  return (
    <div>
      <main className="flex min-h-screen justify-center bg-[#F9F9F9] px-4 py-12 text-black">
        <form className="flex w-full max-w-[500px] flex-col gap-6">
          <h1 className="text-[28px] font-bold leading-tight">
            Companion Builder
          </h1>

          <div className="flex flex-col gap-[10px]">
            <span className={label}>Companion icon</span>
            <div className="flex items-center gap-[10px]">
              <div className="grid h-10 w-10 place-items-center rounded-[10px] border-[0.8px] border-black text-neutral-500">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="1.5" />
                  <path d="M21 16l-5-5-8 8" />
                </svg>
              </div>
              <button
                type="button"
                className="inline-flex h-8 items-center gap-2 rounded-lg border-[0.8px] border-black bg-white px-[14px] text-xs hover:bg-neutral-100"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />
                </svg>
                Upload image
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Companion name</label>
            <input
              className={input}
              placeholder="Enter the companion name - ex: Calculus King"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Subject</label>
            <input
              className={input}
              placeholder="Enter the subject - ex: Math"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>What should this companion teach?</label>
            <input
              className={input}
              placeholder="Enter the topic you want to learn - ex: Derivatives"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Voice Type</label>
            <div className="relative">
              <select className={select} defaultValue="Female">
                <option>Male</option>
                <option>Female</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Speaking Style</label>
            <div className="relative">
              <select className={select} defaultValue="Formal">
                <option>Formal</option>
                <option>Casual</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Language</label>
            <div className="relative">
              <select className={select} defaultValue="English">
                <option>English</option>
                <option>Arabic</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <button
            type="submit"
            className="h-10 rounded-[10px] bg-[#fe5933] text-[13px] font-medium text-white hover:bg-[#ee4a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Build Companion
          </button>
        </form>
      </main>
      ;
    </div>
  );
}
