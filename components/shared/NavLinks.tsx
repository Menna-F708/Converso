 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Show, UserButton, SignOutButton } from "@clerk/nextjs";
import { LogOut } from "lucide-react";

const links = [
  { href: "/home", label: "Home" },
  { href: "/discover", label: "Learning Companions" },
];

// خط اللينك من Figma: 18px / 24px / SemiBold
const base = "text-[18px] leading-[24px] font-semibold tracking-normal";
const ACTIVE = "text-[#FE5933]";
const INACTIVE = "text-black";

function NavLinks() {
  const pathname = usePathname();

  // هل اللينك ده هو الصفحة الحالية؟
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const linkClass = (href: string) =>
    `${base} ${isActive(href) ? ACTIVE : INACTIVE}`;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-[36px] lg:mr-20">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
          {link.label}
        </Link>
      ))}

      <Show when="signed-in">
        <Link href="/journey" className={linkClass("/journey")}>
          My Journey
        </Link>
      </Show>

      {/* مش داخل */}
      <Show when="signed-out">
        <Link
          href="/sign-in"
          className="border border-black w-[99px] h-[38px] rounded-lg text-[14px] flex items-center justify-center"
        >
          Sign in
        </Link>
      </Show>

      {/* داخل: الصورة + أيقونة الخروج */}
      <Show when="signed-in">
        <div className="flex items-center gap-[10px]">
          <UserButton appearance={{ elements: { avatarBox: "w-9 h-9" } }} />
          <SignOutButton>
            <button aria-label="Sign out" className="text-[#FE5933]">
              <LogOut size={24} />
            </button>
          </SignOutButton>
        </div>
      </Show>
    </div>
  );
}

export default NavLinks; 