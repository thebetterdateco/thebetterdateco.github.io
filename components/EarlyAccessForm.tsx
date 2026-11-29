"use client";

import Link from "next/link";
import Script from "next/script";
import { CircleAlert } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { primaryButtonClassName } from "@/components/Button";
import { mailerLiteForm } from "@/lib/mailerlite";
import { contactEmail } from "@/lib/site";

/*
 * Early access signup, connected to MailerLite with its official embedded-form
 * integration, restyled with the site's own design.
 *
 * How it works:
 * - MailerLite's webforms.min.js is the submission mechanism. It finds
 *   `.ml-subscribe-form form`, validates the fields marked `ml-validate-*`,
 *   swaps `button.primary` for `button.loading` while sending, submits the
 *   form to its `action` URL and, only when MailerLite responds
 *   `{ success: true }`, calls `window.ml_webform_success_<webformId>()`.
 * - This component keeps the class names, ids, field names and hidden fields
 *   that the script relies on (copied from the embed code), and defines the
 *   success callback so it shows our success message instead of using jQuery.
 * - It mirrors the script's validation state (`ml-error` classes) into
 *   accessible messages, so the script stays the single source of truth.
 * - It loads the script only when someone interacts with the form, so
 *   visitors who never use the form don't load MailerLite at all.
 * - It loads MailerLite's own jQuery copy first and hands it to the script as
 *   `window.ml_jQuery` (exactly what the script does itself after loading
 *   jQuery). With jQuery already present, the script skips creating its
 *   `ml_guid` localStorage identifier. This relies on the current behaviour
 *   of webforms.min.js (see lib/mailerlite.ts).
 * - MailerLite's default stylesheet, fonts (assets.mlcdn.com/fonts.css) and
 *   the extra `.../takel` request in the embed are intentionally not
 *   included. None of them is needed to submit the form.
 */

const { webformId, action, scriptSrc, jquerySrc } = mailerLiteForm;
const successCallbackName = `ml_webform_success_${webformId}`;
// MailerLite's own generic error text, which we replace with ours.
const mailerLiteDefaultError = "Something went wrong, please try again";
// If the script still hasn't set up the form after this long, assume it was blocked.
const scriptTimeoutMs = 8000;

const messages = {
  emailMissing: "Please enter your email address.",
  emailInvalid: "Please enter a valid email address.",
  consentMissing: "Please tick the box to confirm you'd like to receive emails from us.",
  stillLoading: "The signup form is still loading. Please try again in a moment.",
  failed: "Sorry, something went wrong and you haven't been added to the list. Please try again.",
};

type MailerLiteJQuery = (element: Element) => { data: (key: string) => unknown };
type JQueryGlobal = { ajax?: unknown; noConflict: (removeAll: boolean) => JQueryGlobal };

// Hand the jQuery we loaded to MailerLite's script as `ml_jQuery`, removing
// the global `jQuery`/`$` again (the same thing the script does itself).
function provideMailerLiteJQuery(): boolean {
  const w = window as unknown as { jQuery?: JQueryGlobal; ml_jQuery?: JQueryGlobal };
  if (w.ml_jQuery && typeof w.ml_jQuery.ajax === "function") return true;
  if (w.jQuery && typeof w.jQuery.ajax === "function") {
    w.ml_jQuery = w.jQuery.noConflict(true);
    return true;
  }
  return false;
}

function ErrorMessage({ id, className = "mt-2", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <p id={id} className={`${className} flex items-start gap-1.5 text-left text-small text-ink`}>
      <CircleAlert aria-hidden="true" className="mt-[2px] h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
      <span>{children}</span>
    </p>
  );
}

const unavailableMessage = (
  <>
    We couldn&apos;t load the signup form. If you use an ad or content blocker, please allow this page and try again, or
    email us at{" "}
    <a href={`mailto:${contactEmail}`} className="underline underline-offset-2 transition-colors hover:text-ink-soft">
      {contactEmail}
    </a>
    .
  </>
);

export function EarlyAccessForm() {
  const [loadScript, setLoadScript] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);
  const [jqueryReady, setJqueryReady] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [notice, setNotice] = useState<ReactNode>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const emailGroupRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const consentRowRef = useRef<HTMLDivElement>(null);
  const consentInputRef = useRef<HTMLInputElement>(null);
  const primaryButtonRef = useRef<HTMLButtonElement>(null);
  const loadingButtonRef = useRef<HTMLButtonElement>(null);
  const serverErrorRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const succeededRef = useRef(false);
  const wasSubmittingRef = useRef(false);
  const scriptRequestedAtRef = useRef<number | null>(null);

  const requestScript = useCallback(() => {
    if (scriptRequestedAtRef.current === null) scriptRequestedAtRef.current = Date.now();
    setLoadScript(true);
  }, []);

  // The success callback MailerLite calls after a confirmed successful submission.
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    w[successCallbackName] = () => {
      succeededRef.current = true;
      setSucceeded(true);
    };
    return () => {
      delete w[successCallbackName];
    };
  }, []);

  useEffect(() => {
    if (succeeded) successRef.current?.focus();
  }, [succeeded]);

  // Browser validation stays on without JavaScript (the fields are `required`);
  // with JavaScript, MailerLite's validation and our messages take over.
  useEffect(() => {
    if (formRef.current) formRef.current.noValidate = true;
  }, [succeeded]);

  // Reflect the script's state (validation classes, loading button, server
  // error) as accessible messages.
  const syncFromMailerLite = useCallback(() => {
    const emailGroup = emailGroupRef.current;
    const consentRow = consentRowRef.current;
    const loadingButton = loadingButtonRef.current;
    const serverError = serverErrorRef.current;
    if (!emailGroup || !consentRow || !loadingButton || !serverError) return;

    const emailInvalid = emailGroup.classList.contains("ml-error");
    const consentInvalid = consentRow.classList.contains("ml-error");
    setEmailError(
      emailInvalid ? (emailInputRef.current?.value.trim() ? messages.emailInvalid : messages.emailMissing) : null,
    );
    setConsentError(consentInvalid ? messages.consentMissing : null);

    const isSubmitting = loadingButton.style.display !== "none";
    if (wasSubmittingRef.current && !isSubmitting && !succeededRef.current) {
      // The request finished without MailerLite confirming success.
      const serverErrorText = serverError.classList.contains("d-none") ? "" : serverError.textContent?.trim() ?? "";
      if (serverErrorText && serverErrorText !== mailerLiteDefaultError) setNotice(serverErrorText);
      else if (serverErrorText || (!emailInvalid && !consentInvalid)) setNotice(messages.failed);

      if (emailInvalid) emailInputRef.current?.focus();
      else if (!document.activeElement || document.activeElement === document.body) primaryButtonRef.current?.focus();
    }
    wasSubmittingRef.current = isSubmitting;
    setSubmitting(isSubmitting);
  }, []);

  useEffect(() => {
    const form = formRef.current;
    if (!form || succeeded) return;
    const observer = new MutationObserver(syncFromMailerLite);
    observer.observe(form, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    return () => observer.disconnect();
  }, [succeeded, syncFromMailerLite]);

  // Runs before MailerLite's own submit handler (React capture phase).
  const handleSubmitCapture = (event: FormEvent<HTMLFormElement>) => {
    setNotice(null);
    const mlJQuery = (window as unknown as { ml_jQuery?: MailerLiteJQuery }).ml_jQuery;
    const ready = Boolean(mlJQuery && mlJQuery(event.currentTarget).data("ml-submit-bound"));

    if (!ready) {
      // The script isn't handling the form yet: never let it submit some other way.
      event.preventDefault();
      requestScript();
      const requestedAt = scriptRequestedAtRef.current;
      const timedOut = requestedAt !== null && Date.now() - requestedAt > scriptTimeoutMs;
      setNotice(scriptFailed || timedOut ? unavailableMessage : messages.stillLoading);
      return;
    }

    // After MailerLite has validated, move focus to the first invalid field.
    window.setTimeout(() => {
      if (emailGroupRef.current?.classList.contains("ml-error")) emailInputRef.current?.focus();
      else if (consentRowRef.current?.classList.contains("ml-error")) consentInputRef.current?.focus();
    }, 0);
  };

  const clearFieldError = (group: HTMLElement | null, input: HTMLInputElement | null) => {
    if (!group?.classList.contains("ml-error")) return;
    group.classList.remove("ml-error");
    input?.setAttribute("aria-invalid", "false");
  };

  return (
    <div
      id={`mlb2-${webformId}`}
      className={`ml-form-embedContainer ml-subscribe-form ml-subscribe-form-${webformId} mx-auto mt-8 max-w-[520px]`}
      onFocus={requestScript}
      onPointerEnter={requestScript}
    >
      {succeeded ? (
        <div ref={successRef} tabIndex={-1} className="ml-form-successBody row-success focus:outline-none">
          <h3 className="font-display text-card text-ink">You&apos;re on the list!</h3>
          <div className="mt-3 space-y-3 text-body text-ink-soft">
            <p>We&apos;re looking forward to sharing what&apos;s coming next at The Better Date Co.</p>
            <p>Here&apos;s to better dates and deeper connection.</p>
          </div>
        </div>
      ) : (
        <form
          ref={formRef}
          className="ml-block-form"
          action={action}
          data-code=""
          method="post"
          target="_blank"
          onSubmitCapture={handleSubmitCapture}
          aria-busy={submitting}
        >
          <div className="flex flex-col gap-3 dt:flex-row dt:items-start">
            <div
              ref={emailGroupRef}
              className="ml-field-group ml-field-email ml-validate-email ml-validate-required group w-full dt:flex-1"
            >
              <label htmlFor="early-access-email" className="sr-only">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="early-access-email"
                type="email"
                name="fields[email]"
                autoComplete="email"
                placeholder="Your email address"
                required
                aria-describedby={emailError ? "early-access-email-error" : undefined}
                onInput={() => clearFieldError(emailGroupRef.current, emailInputRef.current)}
                className="min-h-[48px] w-full rounded-[5px] border border-line bg-surface px-4 text-body text-ink placeholder:text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent group-[.ml-error]:border-accent"
              />
              {emailError ? <ErrorMessage id="early-access-email-error">{emailError}</ErrorMessage> : null}
            </div>
            <button
              ref={primaryButtonRef}
              type="submit"
              className={`primary ${primaryButtonClassName} shrink-0`}
              data-analytics-id="early_access_join"
            >
              Join early access
            </button>
            {/* Shown by MailerLite's script while the submission is in progress. */}
            <button
              ref={loadingButtonRef}
              type="button"
              disabled
              style={{ display: "none" }}
              className={`loading ${primaryButtonClassName} relative shrink-0 cursor-wait`}
            >
              <span aria-hidden="true" className="invisible">
                Join early access
              </span>
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
              </span>
              <span className="sr-only">Loading...</span>
            </button>
          </div>

          {/* Consent: required by MailerLite's validation (ml-validate-required). As in
              the official embed, the checkbox has no name and isn't sent. */}
          <div
            ref={consentRowRef}
            className="ml-form-checkboxRow ml-validate-required mt-4 flex items-start justify-center gap-2.5 text-left"
          >
            <input
              ref={consentInputRef}
              id="early-access-consent"
              type="checkbox"
              required
              aria-describedby={consentError ? "early-access-consent-error" : undefined}
              onChange={(event) => {
                if (event.currentTarget.checked) clearFieldError(consentRowRef.current, consentInputRef.current);
              }}
              className="mt-[3px] h-4 w-4 shrink-0 accent-accent"
            />
            <label htmlFor="early-access-consent" className="text-small text-ink-soft">
              I&apos;d like to receive launch news and early access opportunities by email from The Better Date Co.
            </label>
          </div>
          {consentError ? <ErrorMessage id="early-access-consent-error">{consentError}</ErrorMessage> : null}

          <input type="hidden" name="ml-submit" value="1" />
          <input type="hidden" name="anticsrf" value="true" />

          {/* MailerLite writes request errors here; we show them in the alert below. */}
          <p ref={serverErrorRef} className="ml-server-error d-none hidden" aria-hidden="true" />
          <div role="alert">{notice ? <ErrorMessage className="mt-3">{notice}</ErrorMessage> : null}</div>
          <p className="sr-only" role="status">
            {submitting ? "Sending…" : ""}
          </p>

          <p className="mt-3 text-small text-ink-muted">
            Unsubscribe anytime.{" "}
            <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-ink">
              Privacy Policy
            </Link>
          </p>
        </form>
      )}

      {/* jQuery first, then MailerLite's script once jQuery is in place. */}
      {loadScript ? (
        <Script
          src={jquerySrc}
          strategy="afterInteractive"
          onReady={() => {
            if (provideMailerLiteJQuery()) setJqueryReady(true);
            else setScriptFailed(true);
          }}
          onError={() => setScriptFailed(true)}
        />
      ) : null}
      {loadScript && jqueryReady ? (
        <Script src={scriptSrc} strategy="afterInteractive" onError={() => setScriptFailed(true)} />
      ) : null}
    </div>
  );
}
