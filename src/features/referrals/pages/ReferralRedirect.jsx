import { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import {
  getPortal,
  readReferrals,
  writeReferrals,
} from "../lib/referralConfig";

export default function ReferralRedirect() {
  const { code } = useParams();
  const [searchParams] = useSearchParams();
  const started = useRef("");
  const [message, setMessage] = useState("Checking your referral link…");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    const runKey = `${code}:${searchParams.get("to") || ""}`;
    if (started.current === runKey) return;
    started.current = runKey;
    const referrals = readReferrals();
    const index = referrals.findIndex(
      (item) => item.code?.toLowerCase() === code?.toLowerCase(),
    );
    const referral = index >= 0 ? referrals[index] : null;
    const portal = referral ? getPortal(referral.opportunity) : null;
    const requestedDestination =
      searchParams.get("to") || referral?.destination || portal?.url || "";
    let target;
    try {
      target = new URL(requestedDestination);
    } catch {
      setMessage("This referral link is invalid or expired.");
      return;
    }
    if (
      !["careerlabconsulting.com", "www.careerlabconsulting.com"].includes(
        target.hostname,
      )
    ) {
      setMessage("This referral link points to an unapproved destination.");
      return;
    }
    target.searchParams.set("ref", code);
    if (index >= 0) {
      referrals[index] = {
        ...referral,
        clicks: (referral.clicks || 0) + 1,
        lastClickedAt: new Date().toISOString(),
      };
      writeReferrals(referrals);
    }
    setDestination(target.toString());
    setMessage(
      `Taking you to ${portal?.label || "your selected Career Lab opportunity"}…`,
    );
    const timer = window.setTimeout(
      () => window.location.replace(target.toString()),
      1200,
    );
    return () => window.clearTimeout(timer);
  }, [code, searchParams]);

  return (
    <main className="grid min-h-[65vh] place-items-center px-5 py-16 text-center text-slate-100">
      <div className="max-w-md rounded-3xl border border-blue-300/15 bg-[#0b1932]/90 p-9 shadow-2xl shadow-blue-950/30">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-500/15 text-blue-300">
          <LoaderCircle size={27} className="animate-spin" />
        </span>
        <p className="mt-5 text-xs font-bold tracking-[.2em] text-blue-300">
          CAREER LAB CONSULTING
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white">
          Your opportunity is waiting
        </h1>
        <p className="mt-3 text-sm text-slate-400">{message}</p>
        {destination && (
          <a
            href={destination}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200"
          >
            Continue now <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </main>
  );
}
