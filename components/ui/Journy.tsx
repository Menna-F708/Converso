import Image from "next/image";

type ProfileHeaderProps = {
  className?: string;
};

export default function ProfileHeader({ className = "" }: ProfileHeaderProps) {
  return (
    <section
      className={`mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-6 px-4 pt-10 opacity-100 lg:h-[110px] lg:flex-row lg:items-center lg:px-0 lg:pt-0 xl:w-[1280px] ${className}`}
    >
      {/* User info */}
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <Image
          src="/assets/33333.png"
          width={109}
          height={109}
          alt="Adrian Hajdin"
          className="h-[80px] w-[80px] shrink-0 rounded-[14px] object-cover sm:h-[109px] sm:w-[109px]"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="break-words text-[30px] font-bold leading-tight sm:text-3xl">
            Adrian Hajdin
          </h1>
          <p className=" font-bricolage text-[18px] font-normal leading-[24px] tracking-[0%] align-middle text-[#111111]">
            adrian@jsmastery.pro
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex w-full flex-col gap-4 sm:flex-row sm:gap-[30px] lg:h-[110px] lg:w-[455px] lg:shrink-0 lg:items-stretch">
        {/* ===== Card 1: Lessons Completed ===== */}
        <div className="box-border flex h-[110px] w-full shrink-0 flex-col gap-[10px] rounded-[10px] border border-black bg-white p-[20px] sm:w-[207px]">
          <div className="flex h-[36px] items-center gap-[8px]">
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              stroke="#fe5933"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <circle cx="16" cy="16" r="11" />
              <path d="M11.5 16.5l3.2 3.2 6-7" />
            </svg>
            <span className="text-3xl font-bold leading-none">23</span>
          </div>
          <p className="font-bricolage whitespace-nowrap text-[16px] font-normal leading-[24px] tracking-normal text-neutral-700">
            Lessons Completed
          </p>
        </div>

        {/* ===== Card 2: Companions Created ===== */}
        <div className="box-border flex h-[110px] w-full shrink-0 flex-col gap-[10px] rounded-[10px] border border-black bg-white p-[20px] sm:w-[207px]">
          <div className="flex h-[36px] items-center gap-[8px]">
            <div className="relative h-[30px] w-[30px] shrink-0">
              <svg
                width="25.9975"
                height="21.7637"
                viewBox="1 3 22 17"
                preserveAspectRatio="none"
                fill="none"
                stroke="#fe5933"
                strokeWidth="2"
                className="absolute left-[2px] top-[4.37px]"
              >
                <path d="M2 9l10-5 10 5-10 5L2 9z" />
                <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
              </svg>
            </div>
            <span className="text-3xl font-bold leading-none">10</span>
          </div>
          <p className="font-bricolage whitespace-nowrap text-[16px] font-normal leading-[24px] tracking-normal text-neutral-700">
            Companions Created
          </p>
        </div>
      </div>
    </section>
  );
}