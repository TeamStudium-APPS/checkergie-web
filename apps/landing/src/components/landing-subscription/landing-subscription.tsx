"use client";

import SubscriptionComplete from "./subscription-complete";
import WaitlistEmailForm from "./waitlist-email-form";

interface LandingSubscriptionProps {
  completed: boolean;
  alreadyRegistered: boolean;
  onRequestSubscribe: (email: string) => Promise<void>;
  onReset: () => void;
  onOpenProfile: () => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

const LandingSubscription = ({
  completed,
  alreadyRegistered,
  onRequestSubscribe,
  onReset,
  onOpenProfile,
  onOpenTerms,
  onOpenPrivacy,
}: LandingSubscriptionProps) => (
  <div id="hero-signup-btm" className="renewal-shell beta-area">
    <section id="hero-subscription-btm" className="beta-card" aria-labelledby="beta-title">
      <div className="beta-intro">
        <h2 id="beta-title">
          <span className="whitespace-nowrap">체커기 베타</span>{" "}
          <span className="whitespace-nowrap">알림 받기</span>
        </h2>
        <p>이메일을 남기면 베타가 시작될 때 알려 드려요.</p>
      </div>
      {completed ? (
        <SubscriptionComplete
          id="beta-subscription"
          alreadyRegistered={alreadyRegistered}
          onReset={onReset}
          onOpenProfile={onOpenProfile}
        />
      ) : (
        <WaitlistEmailForm
          id="beta-subscription"
          onRequestSubscribe={onRequestSubscribe}
          onOpenTerms={onOpenTerms}
          onOpenPrivacy={onOpenPrivacy}
        />
      )}
    </section>
  </div>
);

export default LandingSubscription;
