"use client";

import { useState, type FormEvent } from "react";

import { sendGAEvent } from "@next/third-parties/google";

import { Button, Form, TextField } from "@checkergie/ui";
import { waitlistSubscribeRequestSchema, warmUpWaitlistApi } from "@checkergie/api";

const REQUEST_FAILED_MESSAGE = "신청하지 못했어요. 잠시 후 다시 시도해 주세요.";

let warmUpRequested = false;
const warmUpOnce = () => {
  if (warmUpRequested) return;
  warmUpRequested = true;
  warmUpWaitlistApi().catch(() => {});
};

export interface WaitlistEmailFormProps {
  id: string;
  onRequestSubscribe: (email: string) => void | Promise<void>;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

const WaitlistEmailForm = ({ id, onRequestSubscribe, onOpenTerms, onOpenPrivacy }: WaitlistEmailFormProps) => {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const result = waitlistSubscribeRequestSchema.safeParse({ email });
    if (!result.success) {
      const input = event.currentTarget.querySelector<HTMLInputElement>('input[name="email"]');
      input?.setCustomValidity(result.error.issues[0].message);
      input?.reportValidity();
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      await onRequestSubscribe(email);
    } catch {
      sendGAEvent("event", "waitlist_submit_result", { form_location: "beta", result: "error" });
      setMessage(REQUEST_FAILED_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailInput = (event: FormEvent<HTMLInputElement>) => {
    warmUpOnce();
    event.currentTarget.setCustomValidity("");
  };

  return (
    <Form id={id} className="min-w-0 gap-cg-2" onSubmit={handleSubmit}>
      <Form.Field
        name="email"
        label="알림 받을 이메일"
        required
        className="gap-cg-2"
        help={
          <span className="signup-help">
            신청하면 이메일 수집 및 이용에 동의하게 됩니다. 이메일은 출시 알림에만 사용해요.{" "}
            <button type="button" aria-haspopup="dialog" onClick={onOpenTerms}>이용약관</button>
            {" · "}
            <button type="button" aria-haspopup="dialog" onClick={onOpenPrivacy}>개인정보처리방침</button>
          </span>
        }
      >
        <div className="waitlist-fields">
          <TextField
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            onFocus={warmUpOnce}
            onInput={handleEmailInput}
            onInvalid={() => sendGAEvent("event", "waitlist_submit_result", { form_location: "beta", result: "invalid" })}
            wrapperClassName="min-w-0 w-full min-h-11"
          />
          <Button
            type="submit"
            loading={submitting}
            className="min-h-11 shrink-0 whitespace-nowrap"
            onClick={() => sendGAEvent("event", "waitlist_submit_click", { form_location: "beta" })}
          >
            알림 신청하기
          </Button>
        </div>
      </Form.Field>
      <p role="status" className="text-cg-caption-sm text-cg-text empty:hidden">{message}</p>
    </Form>
  );
};
export default WaitlistEmailForm;
