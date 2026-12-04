import SubscriptionCard from "../../sections/Subscription/Subscription-card";


function CurvedArrow() {
  return (
    <svg
      width="48"
      height="44"
      viewBox="0 0 48 44"
      fill="none"
      stroke="#FE5933"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M44 6C24 4 8 14 6 36" />
      <path d="m1 29 5 8 8-5" />
    </svg>
  );
}
export default function Subscription() {
  return (
    <div>
      <div className="mx-auto w-full max-w-[1280px]">
         <header className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-bricolage text-[32px] font-bold leading-[120%] text-black sm:text-[40px]">
            Choose Your Learning Journey
          </h1>
          <p className="mx-auto w-full max-w-[588px] text-center text-[15px] leading-[28px] text-[#111111] sm:text-[16px] xl:h-[56px] xl:w-[588px]">
            Start free, upgrade anytime. Unlock smarter Conversations, deeper
            insights, and unlimited potential with a plan that fits your goals.
          </p>
        </header>

         <div className="mt-10 hidden grid-cols-3 gap-8 lg:grid">
          <div />
          <div className="flex items-end justify-center gap-1 pb-2">
            <CurvedArrow />
            <span className="mb-6 text-[18px] text-black">Most popular!</span>
          </div>
          <div />
        </div>

       <SubscriptionCard/>
      </div>
    </div>
  );
}
