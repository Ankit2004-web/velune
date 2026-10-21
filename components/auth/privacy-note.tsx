export function PrivacyNote() {
  return (
    <div className="mt-6 flex items-start gap-2.5 text-left">
      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-violet-900" aria-hidden="true">
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <rect x="4.5" y="9" width="11" height="8" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 9V7.2a3 3 0 0 1 6 0V9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </span>
      <div>
        <p className="text-sm font-medium text-violet-900">Private by design</p>
        <p className="mt-0.5 text-xs leading-5 text-[#6B6280]">Your gift is made for one. No public profiles. No social feed.</p>
      </div>
    </div>
  );
}
