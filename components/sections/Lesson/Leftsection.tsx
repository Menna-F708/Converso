 import Image from "next/image";

export default function Leftsection() {
  return (
    <div>
        <div className="flex min-w-0 flex-1 flex-col gap-6">
                    <div className="flex min-h-[320px] flex-col items-center justify-center gap-6 rounded-[20px] border-4 border-[#FE5933] bg-white p-6 shadow-[0px_0px_0px_2px_#1212121A,inset_0px_0px_1px_8px_#FE59331A] lg:h-[500px]">
                      <div className="flex h-[150px] w-[150px] items-center justify-center rounded-[20px] bg-[#E5D0FF]">
                        <Image
                          src="/assets/icon.png"
                          width={80}
                          height={80}
                          alt="Science"
                        />
                      </div>
                      <h3 className="font-bricolage text-[28px] font-bold text-black">
                        Neura the Brainy Explorer
                      </h3>
                    </div>
      
                    <p className="font-bricolage text-center align-middle text-[24px] font-normal leading-[160%] tracking-[0px] text-black">
                      Neural networks of the brain are made up of billions of neurons
                      <br />
                      <span className="text-[#C4C4C4]">
                        (nerve cells) that communicate through electrical and chemical
                        signals
                      </span>
                    </p>
                  </div>
      
    </div>
  )
}
