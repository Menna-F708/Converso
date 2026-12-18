// import Navbar from "../../../components/shared/Navbar";
// import Link from "next/link";
// import Image from "next/image";
import Supscription from "../../../components/sections/Subscription/Subscription";




export default function Page() {
  return (
    <div>
      {/* <Navbar className="flex items-center gap-3 sm:gap-6 lg:gap-9 mr-4 sm:mr-10 lg:mr-20 text-[13px] sm:text-[15px] lg:text-[18px]">
        <Link href="/home">Home</Link>
        <Link href="/discover">Learning Companions</Link>
        <Link href="/journey">My Journey</Link>
        <div className="flex h-[70px] flex-row items-center justify-between gap-[10px] bg-white px-4 sm:h-[80px] sm:px-8 lg:h-[90px] lg:px-0">
          <Image src="/assets/image.png" width={36} height={36} alt="person" />
        </div>
      </Navbar> */}

      <main className="min-h-screen bg-[#F9F9F9] px-4 pb-20 pt-12 xl:px-0 xl:pt-[70px]">
        <Supscription />
      </main>
    </div>
  );
}
