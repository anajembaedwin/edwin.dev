export function BlinkingCursor() {
  return (
    <div className="px-4 py-1 flex items-center">
      <span
        className="cursor-blink inline-block"
        style={{
          width: "8px",
          height: "14px",
          backgroundColor: "var(--accent-blue)",
        }}
      />
    </div>
  );
}
