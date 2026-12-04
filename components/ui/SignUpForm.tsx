"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

function SignUpForm() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"form" | "code">("form");

  // الخطوة 1: إنشاء الحساب وإرسال الكود
 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();

   const { error } = await signUp.password({
     emailAddress: email,
     password,
   });
   if (error) return;

   const { error: codeError } = await signUp.verifications.sendEmailCode();
   if (codeError) return;

   setStep("code"); // دلوقتي بس ننقل لفورم الكود
 };

  // الخطوة 2: التحقق من الكود
 const handleVerify = async (e: React.FormEvent) => {
   e.preventDefault();

   const { error } = await signUp.verifications.verifyEmailCode({ code });

   if (error) {
     console.error("VERIFY ERROR:", JSON.stringify(error, null, 2));
     return;
   }

   console.log("STATUS بعد التحقق:", signUp.status);

   if (signUp.status === "complete") {
     await signUp.finalize({
       navigate: ({ decorateUrl }) => {
         const url = decorateUrl("/home");
         if (url.startsWith("http")) {
           window.location.href = url;
         } else {
           router.push(url);
         }
       },
     });
   } else {
     console.error("Sign-up لسه مخلصش. الحالة:", signUp.status);
   }
 };

 const needsCode = step === "code";
  return (
    <div className="w-full h-screen bg-[#F9F9F9] flex items-center justify-center px-4 sm:px-0">
      <div className="flex flex-col items-center justify-center border-2 border-black rounded-[20px] sm:rounded-[30px] bg-white w-full max-w-[400px] mx-auto px-5 sm:px-[30px] py-6 sm:py-9 gap-5 sm:gap-7">
        <div className="flex justify-center items-center flex-col w-full gap-[7px]">
          <Image
            src="/assets/ChatGPT Image May 11, 2025, 11_21_54 AM 2.png"
            width={50}
            height={48}
            alt="Converso"
          />
          <p className="text-[13px] sm:text-[14px] text-center text-[#111111]">
            {needsCode
              ? "We sent a code to your email"
              : "Welcome! Please fill in the details to get started"}
          </p>
        </div>

        {needsCode ? (
          /* ===== فورم الكود ===== */
          <form className="w-full flex flex-col gap-3" onSubmit={handleVerify}>
            <label htmlFor="code" className="text-[14px]">
              Verification code
            </label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(eo) => setCode(eo.target.value)}
              className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
            />
            {errors?.fields?.code && <p>{errors.fields.code.message}</p>}
 
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#FE5933] text-white text-sm font-semibold"
              disabled={fetchStatus === "fetching"}
            >
              Verify
            </button>
            <button
              type="button"
              onClick={() => signUp.verifications.sendEmailCode()}
              className="text-xs underline"
            >
              I need a new code
            </button>
            <button
              type="button"
              onClick={() => setStep("form")}
              className="text-xs underline"
            >
              Back
            </button>
          </form>
        ) : (
          <>
            <div className="w-full flex flex-col gap-3">
              <button
                type="button"
                className="w-full h-10 rounded-lg border border-[#E5E5E5] bg-white px-2.5 flex items-center justify-center gap-2 shadow-[0px_1px_2px_0px_#0000001C]"
              >
                <Image
                  src="/assets/flat-color-icons_google.png"
                  width={16}
                  height={16}
                  alt="Google"
                />
                Continue with Google
              </button>
            </div>

            <div className="w-full flex items-center gap-[10px]">
              <div className="flex-1 h-px bg-[#E5E5E5]" />
              <span className="text-sm text-[#111111]">or</span>
              <div className="flex-1 h-px bg-[#E5E5E5]" />
            </div>

            <form
              className="w-full flex flex-col gap-3"
              onSubmit={handleSubmit}
            >
              <label htmlFor="email" className="text-[14px]">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(eo) => setEmail(eo.target.value)}
                className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
              />
              {errors?.fields?.emailAddress && (
                <p>{errors.fields.emailAddress.message}</p>
              )}

              <label htmlFor="password" className="text-[14px]">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(eo) => setPassword(eo.target.value)}
                className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
              />
              {errors?.fields?.password && (
                <p>{errors.fields.password.message}</p>
              )}

              {/* مطلوب من Clerk لحماية التسجيل من البوتات */}
              <div id="clerk-captcha" />

              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#FE5933] text-white text-sm font-semibold"
                disabled={fetchStatus === "fetching"}
              >
                Continue
              </button>
            </form>
          </>
        )}

        <p className="text-[14px] text-center text-[#111111]">
          Already have an account?
          <Link href="/sign-in" className="font-semibold ml-1 text-[#FE5933]">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUpForm;