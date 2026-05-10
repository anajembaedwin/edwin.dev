import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { ContactForm } from "@/components/ui/ContactForm";

export default function ContactPage() {
  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path="~"
        command="./contact.sh"
      />
      <OutputBlock>
        <p
          className="text-xs mb-4"
          style={{ color: "var(--text-muted)" }}
        >
          Running contact.sh...
        </p>
        <ContactForm />
      </OutputBlock>
    </div>
  );
}
