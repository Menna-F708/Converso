"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";

function Signin() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const loading = fetchStatus === "fetching";

  // بعد نجاح الدخول: نثبّت الـ session ونحوّل المستخدم لـ /home
  const finish = async () => {
    await signIn.finalize({
      navigate: ({ session, decorateUrl }) => {
        if (session?.currentTask) {
          console.log(session.currentTask);
          return;
        }
        const url = decorateUrl("/home");
        if (url.startsWith("http")) {
          window.location.href = url;
        } else {
          router.push(url);
        }
      },
    });
  };

  // الضغط على Continue
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await signIn.password({
      emailAddress: email,
      password,
    });

    if (error) {
      console.error(JSON.stringify(error, null, 2));
      return;
    }

    if (signIn.status === "complete") {
      await finish();
    } else if (signIn.status === "needs_client_trust") {
      // جهاز جديد: Clerk بيطلب كود على الإيميل
      await signIn.mfa.sendEmailCode();
    } else {
      console.error("Sign-in not complete:", signIn.status);
    }
  }; 

  // إدخال كود التحقق (للأجهزة الجديدة)
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn.mfa.verifyEmailCode({ code });
    if (signIn.status === "complete") {
      await finish();
    }
  };

  const needsCode = signIn.status === "needs_client_trust";

  return (
    <div className="w-full h-screen bg-[#F9F9F9] flex items-center justify-center px-4 sm:px-0">
      <div className="flex flex-col items-center justify-center border-2 border-black rounded-[20px] sm:rounded-[30px] bg-white w-full max-w-[400px] mx-auto px-5 sm:px-[30px] py-6 sm:py-9 gap-5 sm:gap-7">
        {/* Logo and Welcome */}
        <div className="flex justify-center items-center flex-col w-full gap-[7px]">
          <Image
            src="/assets/ChatGPT Image May 11, 2025, 11_21_54 AM 2.png"
            width={50}
            height={48}
            alt="Converso"
          />
          <h5 className="font-bold text-[18px] sm:text-[20px] text-center">
            {needsCode && (
              <h5 className="font-bold text-[18px] sm:text-[20px] text-center">
                Verify your account
              </h5>
            )}{" "}
          </h5>
          <p className="text-[13px] sm:text-[14px] text-center text-[#111111]">
            {needsCode
              ? "We sent a code to your email"
              : "Welcome back! Please sign in to continue"}
          </p>
        </div>

        {needsCode ? (
           <form onSubmit={handleVerify} className="w-full flex flex-col gap-3">
            <label className="text-[14px]">Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
            />
            {errors?.fields?.code && (
              <p className="text-xs text-red-600">
                {errors.fields.code.message}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 rounded-lg bg-[#FE5933] text-white text-sm font-semibold disabled:opacity-50"
            >
              Verify
            </button>
            <button
              type="button"
              onClick={() => signIn.reset()}
              className="text-xs underline"
            >
              Start over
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

            {/* or */}
            <div className="w-full flex items-center gap-[10px]">
              <div className="flex-1 h-px bg-[#E5E5E5]" />
              <span className="text-sm text-[#111111]">or</span>
              <div className="flex-1 h-px bg-[#E5E5E5]" />
            </div>

            {/* Email + Password + Continue */}
            <form
              onSubmit={handleSubmit}
              className="w-full flex flex-col gap-3"
            >
              <label className="text-[14px]">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
              />
              {errors?.fields?.identifier && (
                <p className="text-xs text-red-600">
                  {errors.fields.identifier.message}
                </p>
              )}

              <label className="text-[14px]">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E5E5E5] px-2.5"
              />
              {errors?.fields?.password && (
                <p className="text-xs text-red-600">
                  {errors.fields.password.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-lg bg-[#FE5933] text-white text-sm font-semibold disabled:opacity-50"
              >
                Continue
              </button>
            </form>
          </>
        )}

        <p className="text-[14px] text-center text-[#111111]">
          Don’t have an account?
          <Link href="/sign-up" className="font-semibold ml-1 text-[#FE5933]">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;