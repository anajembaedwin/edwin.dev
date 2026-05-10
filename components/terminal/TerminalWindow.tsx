import { TitleBar } from "./TitleBar";
import { StatusBar } from "./StatusBar";
import { NavBar } from "./NavBar";
import { InteractivePrompt } from "./InteractivePrompt";
import { CommandHint } from "./CommandHint";

interface TerminalWindowProps {
  children: React.ReactNode;
}

export function TerminalWindow({ children }: TerminalWindowProps) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      <TitleBar />
      <StatusBar />
      <main className="flex-1 overflow-y-auto bg-bg-primary">
        <div className="max-w-4xl mx-auto w-full">
          <CommandHint />
          {children}
          <InteractivePrompt />
        </div>
      </main>
      <NavBar />
    </div>
  );
}
