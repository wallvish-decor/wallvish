import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { buildKnowledgeBase, matchIntent, type ChatAction, type ChatEntry } from '../data/chatbot';
import { booking, contact, routes, whatsappLink } from '../data/site';
import './ChatWidget.css';

type Message = { id: number; from: 'bot' | 'user'; text: string; actions?: ChatAction[] };

const AGENT_CHIP = 'Talk to an agent';
let nextId = 0;
const bot = (text: string, actions?: ChatAction[]): Message => ({ id: nextId++, from: 'bot', text, actions });

const kb: ChatEntry[] = buildKnowledgeBase(
  {
    booking: booking.href,
    mapsHref: contact.mapsHref,
    contactPage: routes.contact,
    customWallpaper: routes.customWallpaper,
    curtains: routes.curtains,
    blinds: routes.blinds,
    wooden: routes.woodenFlooring,
    vinyl: routes.vinylFlooring,
    collections: `${routes.home}#signature-collections`,
  },
  { address: contact.address, hours: contact.hours, phone: contact.phone, email: contact.email },
);

const welcome = bot(
  'Hi! I’m the Wallvish Décor assistant. Ask me about our wallpapers, curtains, blinds or flooring—or pick a question below.',
);

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [asked, setAsked] = useState<Set<string>>(new Set());
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const userQuestions = messages.filter((m) => m.from === 'user').map((m) => m.text);
  const suggestions = useMemo(() => kb.filter((e) => !asked.has(e.id)).slice(0, 3), [asked]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const agentReply = (question?: string) => {
    const lines = question ? [question] : userQuestions.slice(-3);
    const message = lines.length
      ? `Hi Wallvish Décor, I was chatting with your website assistant and would like to speak to someone.\n\nMy question: ${lines.join(' / ')}`
      : 'Hi Wallvish Décor, I’d like to speak to someone from your team.';
    return bot(
      `Our team will be happy to help. Chat with an agent on WhatsApp or call us—we’re available ${contact.hours}.`,
      [
        { label: 'Chat with an agent', kind: 'whatsapp', href: whatsappLink(message) },
        { label: `Call ${contact.phone}`, kind: 'call' },
      ],
    );
  };

  const respond = (text: string, entryId?: string) => {
    const userMsg: Message = { id: nextId++, from: 'user', text };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);

    let reply: Message;
    if (text === AGENT_CHIP) reply = agentReply();
    else {
      const entry = entryId ? kb.find((e) => e.id === entryId) : undefined;
      const intent = entry ? ({ type: 'answer', entry } as const) : matchIntent(text, kb);
      if (intent.type === 'answer') {
        setAsked((s) => new Set(s).add(intent.entry.id));
        reply = bot(intent.entry.answer, intent.entry.actions);
      } else if (intent.type === 'agent') reply = agentReply(text);
      else if (intent.type === 'greeting') reply = bot('Hello! How can I help with your space today?');
      else if (intent.type === 'thanks') reply = bot('You’re welcome! Anything else I can help with?');
      else
        reply = bot(
          'I don’t have a ready answer for that, but our team can help you directly.',
          agentReply(text).actions,
        );
    }
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, reply]);
    }, 450);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    respond(text);
  };

  return (
    <>
      <button
        type="button"
        className={`chat-launcher ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z" />
            <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.6" />
          </svg>
        )}
      </button>

      <div id="chat-panel" className="chat-panel" role="dialog" aria-label="Wallvish Décor assistant" hidden={!open}>
        <header className="chat-panel__header">
          <span className="chat-panel__avatar" aria-hidden="true">W</span>
          <span className="chat-panel__heading">
            <span className="chat-panel__title">Wallvish Assistant</span>
            <span className="chat-panel__status">Instant answers · Agents on WhatsApp</span>
          </span>
          <button type="button" className="chat-panel__close" aria-label="Close chat" onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </button>
        </header>

        <div className="chat-panel__messages" ref={listRef} aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`chat-msg chat-msg--${m.from}`}>
              <p className="chat-msg__bubble">{m.text}</p>
              {m.actions && (
                <div className="chat-msg__actions">
                  {m.actions.map((a) => (
                    <ActionButton key={a.label} action={a} onNavigate={() => setOpen(false)} />
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="chat-msg chat-msg--bot">
              <p className="chat-msg__bubble chat-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </p>
            </div>
          )}
        </div>

        <div className="chat-panel__chips" aria-label="Suggested questions">
          {suggestions.map((s) => (
            <button key={s.id} type="button" className="chat-chip" onClick={() => respond(s.question, s.id)} disabled={typing}>
              {s.question}
            </button>
          ))}
          <button type="button" className="chat-chip chat-chip--agent" onClick={() => respond(AGENT_CHIP)} disabled={typing}>
            {AGENT_CHIP}
          </button>
        </div>

        <form className="chat-panel__input" onSubmit={onSubmit}>
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type your question…"
            aria-label="Type your question"
            maxLength={300}
          />
          <button type="submit" aria-label="Send" disabled={!draft.trim() || typing}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}

function ActionButton({ action, onNavigate }: { action: ChatAction; onNavigate: () => void }) {
  const cls = `chat-action ${action.kind ? `chat-action--${action.kind}` : ''}`;
  if (action.to) {
    return (
      <Link to={action.to} className={cls} onClick={onNavigate}>
        {action.label} →
      </Link>
    );
  }
  const href = action.href ?? (action.kind === 'call' ? contact.phoneHref : contact.whatsappHref);
  const external = href.startsWith('http');
  return (
    <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {action.label} {external ? '↗' : ''}
    </a>
  );
}
