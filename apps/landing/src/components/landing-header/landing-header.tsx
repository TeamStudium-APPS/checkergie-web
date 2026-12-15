"use client";

import Image from "next/image";
import Link from "next/link";

import { sendGAEvent } from "@next/third-parties/google";

const LandingHeader = ({ completed }: { completed: boolean }) => (
  <header className="renewal-header">
    <div className="renewal-shell renewal-header-inner">
      <Link href="/" className="renewal-wordmark" aria-label="체커기 홈">
        <Image src="/logo.svg" alt="" width={28} height={28} />
        체커기
      </Link>
      <nav aria-label="주요 메뉴" className="renewal-nav">
        <a href="#set1" onClick={() => sendGAEvent("event", "nav_click", { menu: "features" })}>이용 흐름</a>
        <a
          href="#hero-subscription-btm"
          onClick={() => sendGAEvent("event", "nav_click", { menu: "waitlist", completed })}
        >
          {completed ? "신청 완료" : "베타 알림 받기"}
        </a>
      </nav>
    </div>
  </header>
);

export default LandingHeader;
