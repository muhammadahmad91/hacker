export default function BootScreen() {
  return (
    <main className="flex h-screen items-center justify-center bg-black text-green-400 font-mono">
      <div className="text-center space-y-3">
        <p className="animate-pulse text-xl">
          INITIALIZING SYSTEM...
        </p>

        <div className="h-2 w-72 bg-zinc-900 border border-green-500/30 mx-auto overflow-hidden rounded">
          <div className="h-full w-full animate-[loading_2.5s_linear] bg-green-400" />
        </div>

        <p className="text-xs opacity-60">
          access granted ✓
        </p>
      </div>
    </main>
  );
}