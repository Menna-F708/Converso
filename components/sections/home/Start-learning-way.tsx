import Companion from "../../ui/Newcompanionbtn";
import Image from "next/image";

export default function Buildcompanion() {
  return (
    <div>
      {/* Build a Personalized Learning Companion */}
      <div className="w-full xl:w-[410px] xl:h-[579px] shrink-0 text-center bg-[#2C2C2C] border border-[#000000] rounded-[20px] sm:rounded-[30px] py-6 px-4 sm:py-9 sm:px-6 flex flex-col gap-5 xl:gap-2.5">
        <div className="flex flex-col gap-[18px]">
          <div className="flex justify-center">
            <div className="bg-[#FCCC41] font-bricolage font-medium text-[14px] leading-[20px] tracking-normal w-[188px] h-8 rounded-[10px] py-1.5 px-[14px] flex items-center justify-center gap-2.5">
              Start learning your way.
            </div>
          </div>
          <h3 className="text-[#FFFFFF] font-bricolage font-bold text-[24px] leading-[30px] sm:text-[30px] sm:leading-[36px] tracking-normal">
            Build a Personalize Learning Companion
          </h3>
          <p className="font-bricolage font-normal text-[14px] leading-[20px] sm:text-[16px] sm:leading-[24px] text-[#F9F9F9] tracking-normal">
            Pick a name, subject, voice, & personality — and start learning
            through voice conversations that feel natural and fun.
          </p>
        </div>

        <Image
          src="/assets/Frame1000004489.png"
          width={362}
          height={232}
          alt="frame"
          className="w-full max-w-[362px] h-auto mx-auto"
        />

        <Companion />
      </div>
    </div>
  );
}
