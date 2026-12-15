"use client";

import Image from "next/image";

import { sendGAEvent } from "@next/third-parties/google";

export interface LandingFooterProps {
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

const LandingFooter = ({ onOpenTerms, onOpenPrivacy }: LandingFooterProps) => (
  <footer className="renewal-footer">
    <div className="renewal-shell renewal-footer-inner">
      <div className="renewal-footer-main">
        <div className="renewal-team">
          <Image src="/team-logo.svg" alt="" width={30} height={30} />
          <div><strong>팀 스터디움</strong><p>TEAM STUDIUM</p></div>
        </div>
        <nav className="renewal-footer-links" aria-label="약관과 문의">
          <button type="button" aria-haspopup="dialog" onClick={onOpenTerms}>이용약관</button>
          <button type="button" aria-haspopup="dialog" onClick={onOpenPrivacy}>개인정보처리방침</button>
          <a href="mailto:pcentre@studium.rehab" onClick={() => sendGAEvent("event", "contact_click")}>문의하기</a>
        </nav>
      </div>
      <small>© 2026 팀 스터디움(TEAM STUDIUM). All rights reserved.</small>
    </div>
  </footer>
);

export default LandingFooter;
