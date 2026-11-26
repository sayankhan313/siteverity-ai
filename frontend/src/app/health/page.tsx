import { Suspense } from "react";

async function SystemStatus() {
  let connected = false;

  try {
    const response = await fetch(
      `${process.env.LARAVEL_API_URL}/health`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );

    const data = await response.json();

    connected =
      response.ok && data.database === "connected";
  } catch {
    connected = false;
  }

  return (
    <div className="space-y-4">
      <p className="text-green-400">
        ● Next.js frontend running
      </p>

      <p className={connected ? "text-green-400" : "text-red-400"}>
        ● Laravel and MySQL:{" "}
        {connected ? "Connected" : "Disconnected"}
      </p>
    </div>
  );
}

export default function HealthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 shadow-xl">
        <p className="mb-2 text-sm tracking-widest text-violet-400">
          SYSTEM STATUS
        </p>

        <h1 className="mb-2 text-4xl font-bold">
          SiteVerity
        </h1>

        <p className="mb-8 text-slate-400">
          Real businesses. Real facts. Real websites.
        </p>

        <Suspense fallback={<p>Checking system status...</p>}>
          <SystemStatus />
        </Suspense>
      </div>
    </main>
  );
}
