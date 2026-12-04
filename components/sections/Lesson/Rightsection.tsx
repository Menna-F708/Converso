 import Image from "next/image";
 function MicIcon() {
  return (
    <svg 
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <line x1="12" y1="18" x2="12" y2="22" />
    </svg>
  );
}

function RepeatIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      <path d="M11 10h1v4" />
    </svg>
  );
}
export default function Rightsection() {
  return (
    <div>
      <div className="flex w-full flex-col gap-6 lg:h-[500px] lg:w-[390px] lg:shrink-0">
        {/* كارت Adrian */}
        <div className="flex flex-1 flex-col items-center justify-center gap-5 rounded-[20px] border border-black bg-white p-6">
          <Image
            src="/assets/33333.png"
            width={130}
            height={130}
            alt="Adrian"
            className="h-[130px] w-[130px] rounded-[20px] object-cover"
          />
          <p className="text-[22px] font-bold text-black">Adrian</p>
        </div>

        <div className="grid h-[110px] grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center gap-2 rounded-[20px] border border-black bg-white text-[18px] text-[#111111]">
            <MicIcon />
            Turn off mic
          </button>
          <button className="flex flex-col items-center justify-center gap-2 rounded-[20px] border border-black bg-white text-[18px] text-[#111111]">
            <RepeatIcon />
            Repeat
          </button>
        </div>

        {/* End Lesson */}
        <button className="h-[52px] rounded-[10px] bg-[#F75353] text-[16px] font-medium text-white">
          End Lesson
        </button>
      </div>
    </div>
  );
}
