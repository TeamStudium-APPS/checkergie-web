"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Share2, Sparkles } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { Button } from "@checkergie/ui";

export interface SubscriptionCompleteProps {
  id: string;
  alreadyRegistered?: boolean;
  onReset?: () => void;
  onOpenProfile?: () => void;
}

const SubscriptionComplete = ({
  id,
  alreadyRegistered = false,
  onReset,
  onOpenProfile,
}: SubscriptionCompleteProps) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const [message, setMessage] = useState("");
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    if (alreadyRegistered) heading.current?.focus();
  }, [alreadyRegistered]);

  const share = async () => {
    const method = "share" in navigator ? "native" : "clipboard";
    // 클릭은 결과와 관계없이 share로, 결과는 share_result로 나눠 집계한다.
    // native의 success는 공유할 앱을 고른 시점이라 실제 전달 여부까지 보장하지 않는다.
    sendGAEvent("event", "share", { method });
    setSharing(true);
    setMessage("");
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    try {
      if (method === "native") {
        await navigator.share({
          title: "체커기",
          text: "강의 비교부터 첫 주 수강 계획까지. 체커기를 만나보세요.",
          url: url.href,
        });
      } else {
        await navigator.clipboard.writeText(url.href);
        setMessage("링크를 복사했어요. 친구에게 공유해 주세요!");
      }
      sendGAEvent("event", "share_result", { method, result: "success" });
    } catch (error) {
      const cancelled = error instanceof Error && error.name === "AbortError";
      sendGAEvent("event", "share_result", { method, result: cancelled ? "cancelled" : "error" });
      if (!cancelled)
        setMessage("공유하지 못했어요. 주소창의 링크를 복사해 주세요.");
    } finally {
      setSharing(false);
    }
  };

  return (
    <section id={id} className="signup-confirmation" aria-labelledby={`${id}-title`}>
      <h3 ref={heading} tabIndex={-1} id={`${id}-title`}>
        <Check size={18} aria-hidden="true" />
        {alreadyRegistered ? "이미 신청했어요" : "베타 알림 신청을 완료했어요"}
      </h3>
      <p>베타가 시작되면 신청한 이메일 주소로 알려 드려요.</p>
      <div className="signup-confirmation-actions">
        <Button size="sm" onClick={share} loading={sharing} trailingIcon={<Share2 size={16} />}>
          친구에게 알려주기
        </Button>
        {!alreadyRegistered && (
          <Button size="sm" variant="outline" trailingIcon={<Sparkles size={16} />} onClick={onOpenProfile}>
            맞춤 추천 받기
          </Button>
        )}
      </div>
      <button
        type="button"
        className="signup-reset"
        onClick={() => {
          sendGAEvent("event", "waitlist_reset");
          onReset?.();
        }}
        disabled={!onReset}
      >
        다른 이메일로 신청하기
      </button>
      <p className="empty:hidden" role="status">{message}</p>
    </section>
  );
};

export default SubscriptionComplete;
