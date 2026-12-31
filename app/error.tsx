"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap">
      <h2>Connection interrupted · সংযোগ বিচ্ছিন্ন</h2>
      <button className="btn" onClick={reset}>
        Retry · আবার চেষ্টা করুন
      </button>
    </main>
  );
}
