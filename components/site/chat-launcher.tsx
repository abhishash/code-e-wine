import Link from 'next/link';
import { BotMessageSquare } from 'lucide-react';

export default function ChatLauncher() {
  return (
    <Link className="cr-chat-launcher" href="/contact" aria-label="Start a conversation with CodeRobo">
      <BotMessageSquare aria-hidden="true" />
      <span className="cr-chat-launcher-label">Let&apos;s talk</span>
    </Link>
  );
}
