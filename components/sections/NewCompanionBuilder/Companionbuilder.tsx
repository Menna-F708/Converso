"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCompanion } from "../../../lib/actions/companion.actions";

export default function Companionbuilder() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const label = "text-[13px] font-medium";
  const input =
    "h-12 w-full rounded-[10px] border-[0.8px] border-black bg-white px-[18px] py-[10px] text-[13px] text-black outline-none placeholder:text-neutral-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600";
  const select = `${input} appearance-none pr-11 cursor-pointer`;
  const arrow =
    "pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fd = new FormData(e.currentTarget);

    try {
      await createCompanion({
        name: String(fd.get("name") || "").trim(),
        subject: String(fd.get("subject") || "").trim(),
        topic: String(fd.get("topic") || "").trim(),
        voice: String(fd.get("voice")),
        style: String(fd.get("style")),
        language: String(fd.get("language")),
      });
      router.push("/discover");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <main className="flex min-h-screen justify-center bg-[#F9F9F9] px-4 py-12 text-black">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[500px] flex-col gap-6"
        >
          <h1 className="text-[28px] font-bold leading-tight">
            Companion Builder
          </h1>

          {/* حقل الأيقونة سيبيه زي ما هو في تصميمك، لسه مش شغال */}

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Companion name</label>
            <input
              name="name"
              required
              className={input}
              placeholder="Enter the companion name - ex: Calculus King"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Subject</label>
            <input
              name="subject"
              required
              className={input}
              placeholder="Enter the subject - ex: Math"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>What should this companion teach?</label>
            <input
              name="topic"
              required
              className={input}
              placeholder="Enter the topic you want to learn - ex: Derivatives"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Voice Type</label>
            <div className="relative">
              <select name="voice" className={select} defaultValue="Female">
                <option>Male</option>
                <option>Female</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Speaking Style</label>
            <div className="relative">
              <select name="style" className={select} defaultValue="Formal">
                <option>Formal</option>
                <option>Casual</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            <label className={label}>Language</label>
            <div className="relative">
              <select name="language" className={select} defaultValue="English">
                <option>English</option>
                <option>Arabic</option>
              </select>
              <svg
                className={arrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="h-10 rounded-[10px] bg-[#fe5933] text-[13px] font-medium text-white hover:bg-[#ee4a24] disabled:opacity-60"
          >
            {loading ? "Building..." : "Build Companion"}
          </button>
        </form>
      </main>
    </div>
  );
}