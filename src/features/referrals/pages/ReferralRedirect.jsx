import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { getPortal } from "../lib/referralConfig";
import { useTrackReferralClickMutation } from "../../../store/api/franchisexApi";

const APPROVED_HOSTS = [
  "careerlabconsulting.com",
  "www.careerlabconsulting.com",
];

export default function ReferralRedirect() {
  const { code } = useParams();
  const [trackReferralClick] = useTrackReferralClickMutation();
  const started = useRef("");
  const active = useRef(false);
  const timerRef = useRef(0);
  const [message, setMessage] = useState("Checking your referral link…");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    // POST /r/:code  -> counts a click and returns { destination, name, opportunity }
    const run = () =>
      trackReferralClick(code)
        .unwrap()
        .then((result) => {
          if (!active.current) return;
          let target;
          try {
            target = new URL(result.destination);
          } catch {
            setMessage("This referral link is invalid or expired.");
            return;
          }
          if (!APPROVED_HOSTS.includes(target.hostname)) {
            setMessage(
              "This referral link points to an unapproved destination.",
            );
            return;
          }
          target.searchParams.set("ref", code);
          const portal = result.opportunity
            ? getPortal(result.opportunity)
            : null;
          setDestination(target.toString());
          setMessage(
            `Taking you to ${portal?.label || "your selected Career Lab opportunity"}…`,
          );
          timerRef.current = window.setTimeout(
            () => window.location.replace(target.toString()),
            1200,
          );
        })
        .catch((error) => {
          if (!active.current) return;
          setMessage(
            error.status === 404
              ? "This referral link is invalid or expired."
              : error.message,
          );
        });

    // `active` tracks real mounting (survives StrictMode's dev double-invoke);
    // `started` makes sure the click is counted only once per code.
    active.current = true;
    if (code && started.current !== code) {
      started.current = code;
      run();
    }
    return () => {
      active.current = false;
      window.clearTimeout(timerRef.current);
    };
  }, [code, trackReferralClick]);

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
