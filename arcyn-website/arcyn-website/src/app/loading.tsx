export default function Loading() {
  return (
    <div role="status" className="grid min-h-svh place-items-center">
      <span className="sr-only">Loading</span>
      <svg aria-hidden="true" viewBox="0 0 60 16" className="shimmer w-24 text-blue"><path d="M4 13Q30 -3 56 13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
    </div>
  );
}
