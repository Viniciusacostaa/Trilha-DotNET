type MarkName = "check" | "close" | "arrow" | "play" | "scroll";

export function Mark({ name, size = 20 }: { name: MarkName; size?: number }) {
  const paths: Record<MarkName, React.ReactNode> = {
    check: <path d="m4 10 4 4 8-9" />,
    close: <path d="m5 5 10 10M15 5 5 15" />,
    arrow: <path d="M3 10h13m-5-5 5 5-5 5" />,
    play: <path d="m7 4 9 6-9 6Z" />,
    scroll: <><rect x="6" y="2" width="8" height="15" rx="4" /><path d="M10 5v4" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
