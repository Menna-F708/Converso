import Image from "next/image";
import Rightsection from "../../sections/Lesson/Rightsection";
import LeftSection from "../../sections/Lesson/Leftsection";
export default function Lesson() {
  return (
    <div>
      <div className="min-h-screen bg-[#F9F9F9] px-4 pb-16 pt-6 xl:px-0 xl:pt-[50px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8">
          <div className="box-border flex w-full items-center gap-[28px] rounded-[20px] border border-black bg-white p-4 sm:p-[30px] xl:h-[132px]">
            <div className="flex w-full min-w-0 items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[10px] bg-[#E5D0FF] sm:h-[72px] sm:w-[72px]">
                  <Image
                    src="/assets/icon.png"
                    width={40}
                    height={40}
                    alt="Science"
                    className="h-7 w-7 sm:h-10 sm:w-10"
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-bricolage text-[18px] font-bold leading-[24px] sm:text-[24px] sm:leading-[30px]">
                      Neura the Brainy Explorer
                    </h2>
                    <span className="flex h-[28px] w-[81px] items-center justify-center whitespace-nowrap rounded-[40px] bg-[#151312] text-[14px] text-white">
                      Science
                    </span>
                  </div>
                  <p className="break-words text-[14px] text-[#111111] sm:text-[18px]">
                    Topic: Neural Networks of the Brain
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start whitespace-nowrap text-[16px] text-black sm:text-[24px]">
                45 mins
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row">
            <LeftSection />
            <Rightsection />
          </div>
        </div>
      </div>
    </div>
  );
}
