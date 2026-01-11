import { PromptGenerator } from "@/components/prompt-generator";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden">
        <div className="mx-auto h-full w-full max-w-4xl rounded-full bg-gradient-to-b from-indigo-200/90 via-white to-transparent blur-3xl" />
      </div>
      <PromptGenerator />
    </main>
  );
}
