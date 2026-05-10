interface OutputBlockProps {
  children: React.ReactNode;
}

export function OutputBlock({ children }: OutputBlockProps) {
  return (
    <div className="px-4 pl-8 pb-4 font-mono text-sm">
      {children}
    </div>
  );
}
