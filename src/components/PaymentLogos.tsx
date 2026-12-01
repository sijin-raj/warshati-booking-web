// Accepted payment methods shown under "Pay online now": Visa, Mastercard, mada and Apple Pay.
const badge = "inline-flex h-7 w-11 items-center justify-center rounded-md border border-[#e4e4e7] bg-white";

export default function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`} dir="ltr" aria-hidden="true">
      <span className={badge} title="Visa">
        <svg viewBox="0 0 44 28" className="h-full w-full"><text x="22" y="19" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontStyle="italic" fontSize="13" fill="#1a1f71">VISA</text></svg>
      </span>
      <span className={badge} title="Mastercard">
        <svg viewBox="0 0 44 28" className="h-full w-full"><circle cx="17" cy="14" r="8" fill="#eb001b" /><circle cx="27" cy="14" r="8" fill="#f79e1b" /><path d="M22 7.9a8 8 0 0 1 0 12.2 8 8 0 0 1 0-12.2z" fill="#ff5f00" /></svg>
      </span>
      <span className={badge} title="mada">
        <svg viewBox="0 0 44 28" className="h-full w-full"><rect x="9" y="8.5" width="26" height="2.6" rx="1.3" fill="#259bd6" /><text x="22" y="21" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="10" fill="#84b740">mada</text></svg>
      </span>
      <span className={`${badge} w-16`} title="Apple Pay">
        <svg viewBox="0 0 64 28" className="h-full w-full"><text x="32" y="18.5" textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial, sans-serif" fontWeight="600" fontSize="12" fill="#000">Apple Pay</text></svg>
      </span>
    </div>
  );
}
