'use client';

export function AuthBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#6d5ef5]/15 blur-[140px]" />
      <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-[#8b5cf6]/15 blur-[120px]" />
      <div className="absolute left-10 bottom-24 h-56 w-56 rounded-full bg-[#ffffff]/5 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.06),_transparent_20%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02),_transparent_30%)] opacity-80" />
    </div>
  );
}
