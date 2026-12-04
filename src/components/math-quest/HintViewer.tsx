"use client";

interface HintViewerProps {
  hint: string;
  visible: boolean;
}

export function HintViewer({ hint, visible }: HintViewerProps) {
  if (!visible) return null;
  return (
    <div className="mt-4 rounded-xl border border-[#a67c1e]/25 bg-[#f8f7f4] px-4 py-3 text-sm text-[#a67c1e]">
      <span className="font-semibold">Hint:</span> {hint}
    </div>
  );
}
