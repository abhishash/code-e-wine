'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BotMessageSquare, ChevronDown, Send, Sparkles, X } from 'lucide-react';

const suggestions = ['Robotics & embedded', 'AI & software', 'Start a project'];

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<{ from: 'visitor' | 'coderobo'; text: string }[]>([]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setMessages((current) => [...current, { from: 'visitor', text: message }, { from: 'coderobo', text: "We'd be glad to help. Share a few details with our team and we'll suggest a practical next step." }]);
    setDraft('');
  }

  function chooseSuggestion(topic: string) {
    setMessages((current) => [...current, { from: 'visitor', text: topic }, { from: 'coderobo', text: "We'd be glad to help. Share a few details with our team and we'll suggest a practical next step." }]);
  }

  return (
    <div className="cr-chat-widget">
      {open && (
        <section className="cr-chat-panel" aria-label="Chat with CodeRobo" aria-live="polite">
          <header className="cr-chat-header">
            <span className="cr-chat-avatar"><BotMessageSquare aria-hidden="true" /></span>
            <div><strong>CodeRobo</strong><small><i /> Here to point you in the right direction</small></div>
            <button className="cr-chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X /></button>
          </header>
          <div className="cr-chat-body">
            <div className="cr-chat-welcome"><span><Sparkles aria-hidden="true" /> QUICK HELLO</span><p>Hi there! What are you looking to build?</p></div>
            {messages.map((message, index) => (
              <div className={`cr-chat-message is-${message.from}`} key={`${index}-${message.text}`}>{message.text}{message.from === 'coderobo' && <Link href="/contact">Talk to our team <ArrowUpRight aria-hidden="true" /></Link>}</div>
            ))}
            {messages.length === 0 && <div className="cr-chat-suggestions">{suggestions.map((topic) => <button type="button" key={topic} onClick={() => chooseSuggestion(topic)}>{topic}<ArrowUpRight aria-hidden="true" /></button>)}</div>}
          </div>
          <form className="cr-chat-form" onSubmit={sendMessage}>
            <label className="cr-chat-sr-only" htmlFor="cr-chat-message">Your message</label>
            <input id="cr-chat-message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type a message…" />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()}><Send aria-hidden="true" /></button>
          </form>
          <footer className="cr-chat-footer">A quick way to start a conversation <ChevronDown aria-hidden="true" /></footer>
        </section>
      )}
      <button className={`cr-chat-launcher${open ? ' is-open' : ''}`} type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close CodeRobo chat' : 'Open CodeRobo chat'} aria-expanded={open}>
        {open ? <X aria-hidden="true" /> : <BotMessageSquare aria-hidden="true" />}
        {!open && <span className="cr-chat-launcher-label">Let&apos;s talk</span>}
      </button>
    </div>
  );
}
