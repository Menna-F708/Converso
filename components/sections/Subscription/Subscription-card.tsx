"use client";

import Link from "next/link";
import { Show } from "@clerk/nextjs";
import { CheckoutButton } from "@clerk/nextjs/experimental";
type Feature = { text: string; included: boolean };
const buttonClass =
  "mt-auto flex h-[48px] w-full items-center justify-center gap-[10px] rounded-[14px] bg-[#FE5933] px-[10px] py-[14px] text-[16px] font-medium text-white";
type Plan = {
  name: string;
  price: string;
  desc: string;
  planId?: string; // <-- جديد
  bg: string;
  nameColor: string;
  iconColor: string;
  checkColor: string;
  icon: "bolt" | "layer" | "stack";
  button: string;
  popular?: boolean;
  features: Feature[];
};

const plans: Plan[] = [
  {
    name: "Basic plan",
    price: "$0/mnt",
    desc: "Perfect for testing the waters.",
    bg: "bg-[#E3D0FF]",
    nameColor: "text-[#6B3FD4]",
    iconColor: "#6B3FD4",
    checkColor: "#6B3FD4",
    icon: "bolt",
    button: "Get Started Free",
    features: [
      { text: "10 Conversations/month", included: true },
      { text: "3 Active Companion", included: true },
      { text: "Basic Session Recaps", included: true },
      { text: "Monthly Progress Reports", included: false },
      { text: "Save Conversation History", included: false },
      { text: "Full Performance Dashboards", included: false },
    ],
  },
  {
    name: "Core Learner",
    planId: "cplan_3NeCSHBidevRrNTPDFNujsNg4vl",
    price: "$12/mnt",
    desc: "More Companions. More growth.",
    bg: "bg-[#FFD96B]",
    nameColor: "text-[#151312]",
    iconColor: "#B8860B",
    checkColor: "#151312",
    icon: "layer",
    button: "Upgrade to Core",
    popular: true,
    features: [
      { text: "Everything in Free", included: true },
      { text: "Unlimited Conversations", included: true },
      { text: "Up to 10 Active Companions", included: true },
      { text: "Save Conversation History", included: true },
      { text: "Inline Quizzes & Recaps", included: true },
      { text: "Monthly Progress Reports", included: true },
    ],
  },
  {
    name: "Pro Companion",
    planId: "cplan_3NeCZJf9oGrJJRpCr72JKguDGVc",
    price: "$29/mnt",
    desc: "Your personal AI-powered academy.",
    bg: "bg-[#B9E3FF]",
    nameColor: "text-[#1F4E8C]",
    iconColor: "#1F6FB8",
    checkColor: "#1F6FB8",
    icon: "stack",
    button: "Upgrade to Pro",
    features: [
      { text: "Everything in Core", included: true },
      { text: "Unlimited Companions", included: true },
      { text: "Full Performance Dashboards", included: true },
      { text: "Daily Learning Reminders", included: true },
      { text: "Early Access to New Features", included: true },
      { text: "Priority Support", included: true },
    ],
  },
];

function CheckIcon({ color }: { color: string }) {
  return (
    <span className="relative h-6 w-6 shrink-0 rounded-[12px] bg-white">
      <svg
        width="12"
        height="10.5"
        viewBox="0 0 12 10.5"
        fill="none"
        aria-hidden="true"
        className="absolute left-[6.35px] top-[7.12px]"
      >
        <path
          d="M1 5.6 4.1 8.7 11 1.2"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function XIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[12px] bg-white">
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m2 2 8 8M10 2l-8 8"
          stroke="#F04444"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function PlanIcon({ type, color }: { type: Plan["icon"]; color: string }) {
  return (
    <div
      className="flex h-[56px] w-[56px] items-center justify-center rounded-full border-[1.5px]"
      style={{ borderColor: color, backgroundColor: `${color}1A` }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {type === "bolt" && <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />}
        {type === "layer" && <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5" />}
        {type === "stack" && (
          <>
            <path d="m12 2 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 17 9 5 9-5" />
          </>
        )}
      </svg>
    </div>
  );
}
export default function Subscriptioncard() {
  return (
    <div>
      <div className="mt-10 flex w-full flex-col items-center gap-8 lg:mt-0 lg:flex-row lg:items-stretch xl:h-[588px] xl:w-[1280px]">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`box-border flex w-full max-w-[405.33px] flex-col gap-[10px] rounded-[30px] border-black p-6 lg:flex-1 xl:h-[588px] ${plan.bg} ${
              plan.popular ? "border-4" : "border-2"
            }`}
          >
            <div className="mx-auto flex w-full max-w-[293.33px] flex-col items-center gap-2 text-center xl:h-[168px]">
              <PlanIcon type={plan.icon} color={plan.iconColor} />
              <h2
                className={`font-bricolage text-[18px] font-semibold ${plan.nameColor}`}
              >
                {plan.name}
              </h2>
              <p className="font-bricolage text-[40px] font-bold leading-[110%] text-black">
                {plan.price}
              </p>
              <p className="text-[13px] text-[#111111]">{plan.desc}</p>
            </div>

            <ul className="flex w-full flex-col gap-6 px-[10px] py-5 xl:h-[264px]">
              {plan.features.map((f) => (
                <li
                  key={f.text}
                  className="flex items-center gap-3 font-bricolage text-[16px] font-normal leading-[20px] tracking-[0%] align-middle text-black"
                >
                  {f.included ? (
                    <CheckIcon color={plan.checkColor} />
                  ) : (
                    <XIcon />
                  )}
                  {f.text}
                </li>
              ))}
            </ul>

            {plan.planId ? (
              <>
                <Show when="signed-in">
                  <CheckoutButton planId={plan.planId} planPeriod="month">
                    <button className={`${buttonClass} mt-auto`}>
                      {plan.button}
                    </button>
                  </CheckoutButton>
                </Show>
                <Show when="signed-out">
                  <Link href="/sign-in" className={`${buttonClass} mt-auto`}>
                    {plan.button}
                  </Link>
                </Show>
              </>
            ) : (
              <Link href="/discover" className={`${buttonClass} mt-auto`}>
                {plan.button}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
