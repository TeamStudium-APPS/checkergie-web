"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { isWaitlistAlreadyRegisteredError } from "@checkergie/api";
import LandingHeader from "./landing-header/landing-header";
import LandingOverview from "./landing-overview";
import LandingSubscription from "./landing-subscription/landing-subscription";
import LandingFooter from "./landing-footer/landing-footer";
import type { LandingFooterProps } from "./landing-footer/landing-footer";
import TermsModal from "./landing-modals/terms-modal";
import PrivacyModal from "./landing-modals/privacy-modal";

import "./landing-redesign.css";

export interface SurveyConnection {
  open: boolean;
  email: string;
  onComplete: (result: "saved" | "skipped") => void;
  onOpenChange: (open: boolean) => void;
}
export interface LandingPageProps extends LandingFooterProps {
  onSubscribe: (email: string) => Promise<void>;
  /* 신청 완료 모달 연결. open/email 전달,
   * 추가 정보 API 저장 성공 시에만 onComplete("saved") 호출
   * 건너뛰기는 onComplete("skipped"), X·ESC·배경 닫기는 onOpenChange(false) 호출
   */
  renderSurvey: (props: SurveyConnection) => ReactNode;
}

const LandingPage = ({
  onSubscribe,
  renderSurvey,
  onOpenTerms,
  onOpenPrivacy,
}: LandingPageProps) => {
  const [termsOpen, setTermsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);
  const [formVersion, setFormVersion] = useState(0);
  const pending = useRef(false);
  const reset = () => {
    setCompleted(false);
    setAlreadyRegistered(false);
    setEmail("");
    setOpen(false);
    setFormVersion((value) => value + 1);
    requestAnimationFrame(() => {
      document.getElementById("beta-subscription")?.scrollIntoView({ block: "center", behavior: "instant" });
      requestAnimationFrame(() => document.getElementById("beta-subscription")?.querySelector<HTMLInputElement>('input[name="email"]')?.focus({ preventScroll: true }));
    });
  };
  const request = async (value: string) => {
    if (pending.current || open || completed) return;
    pending.current = true;
    try {
      await onSubscribe(value);
      // 이메일은 GA 약관상 개인 식별 정보라 전송하지 않고 등록 건수만 집계한다.
      sendGAEvent("event", "sign_up", { method: "waitlist", form_location: "beta" });
      sendGAEvent("event", "waitlist_submit_result", { form_location: "beta", result: "success" });
      setEmail(value);
      setCompleted(true);
      setOpen(true);
    } catch (error) {
      if (!isWaitlistAlreadyRegisteredError(error)) throw error;
      sendGAEvent("event", "waitlist_submit_result", { form_location: "beta", result: "already_registered" });
      setEmail(value);
      setAlreadyRegistered(true);
      setCompleted(true);
    } finally { pending.current = false; }
  };
  const complete = () => {
    setOpen(false);
    requestAnimationFrame(() => document.getElementById("beta-subscription")?.scrollIntoView({ block: "center", behavior: "instant" }));
  };
  const handleOpenProfile = () => {
    sendGAEvent("event", "profile_open");
    setOpen(true);
  };
  const handleOpenTerms = () => {
    sendGAEvent("event", "policy_open", { policy: "terms" });
    (onOpenTerms ?? (() => setTermsOpen(true)))();
  };
  const handleOpenPrivacy = () => {
    sendGAEvent("event", "policy_open", { policy: "privacy" });
    (onOpenPrivacy ?? (() => setPrivacyOpen(true)))();
  };

  return <div className="renewed-landing">
    <LandingHeader completed={completed} />
    <main id="main-content" className="flex-1" aria-label="체커기 랜딩">
      <LandingOverview />
      <LandingSubscription
        key={formVersion}
        completed={completed}
        alreadyRegistered={alreadyRegistered}
        onRequestSubscribe={request}
        onReset={reset}
        onOpenProfile={handleOpenProfile}
        onOpenTerms={handleOpenTerms}
        onOpenPrivacy={handleOpenPrivacy}
      />
    </main>
    <LandingFooter onOpenTerms={handleOpenTerms} onOpenPrivacy={handleOpenPrivacy} />
    <Fragment key={`survey-${formVersion}`}>{renderSurvey({ open, email, onComplete: complete, onOpenChange: setOpen })}</Fragment>
    {/* Modal은 사용자가 바깥 클릭, ESC, X로 닫을 때만 onOpenChange(false)를 호출한다. */}
    <TermsModal open={termsOpen} onOpenChange={(next) => { if (!next) sendGAEvent("event", "policy_close", { policy: "terms" }); setTermsOpen(next); }} />
    <PrivacyModal open={privacyOpen} onOpenChange={(next) => { if (!next) sendGAEvent("event", "policy_close", { policy: "privacy" }); setPrivacyOpen(next); }} />
  </div>;
};

export default LandingPage;
