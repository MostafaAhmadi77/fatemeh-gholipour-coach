// Chat box shared by coach and athlete. `me` = 'coach' | 'athlete' (my bubbles are lime).
import { useEffect, useRef, useState } from 'react';
import { Avatar, Icon, Loader } from '@/components/ui';
import { useChatMessages, useMarkChatRead, useSendMessage } from '@/hooks/api/useChat';
import { cn } from '@/utils/cn';
import { clockTime, shortDate } from '@/utils/dates';

export function ChatThread({ athleteId, me, title, subtitle }) {
  const { data: messages = [], isLoading } = useChatMessages(athleteId);
  const sendMessage = useSendMessage(athleteId);
  const { mutate: markRead } = useMarkChatRead();
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  // scroll to the newest message; the coach marks the thread as read
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
    if (me === 'coach') markRead(athleteId);
  }, [messages.length, athleteId, me, markRead]);

  function submit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage.mutate(trimmed);
    setText('');
  }

  return (
    <div className="border-line/60 bg-surface-card flex h-[min(70vh,640px)] flex-col overflow-hidden rounded-[22px] border">
      <div className="border-line/60 flex items-center gap-3 border-b p-4">
        <Avatar name={title} />
        <div>
          <b>{title}</b>
          {subtitle && <p className="text-mute text-xs">{subtitle}</p>}
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {isLoading && <Loader />}
        {!isLoading && !messages.length && (
          <p className="text-mute p-6 text-center text-sm">هنوز پیامی نیست؛ اولین پیام را بفرست.</p>
        )}
        {messages.map((message) => {
          const mine = message.from === me;
          return (
            <div key={message.id} className={cn('flex', mine ? 'justify-start' : 'justify-end')}>
              <div
                className={cn(
                  'max-w-[78%] rounded-2xl px-3.5 py-2 text-sm leading-7',
                  mine ? 'bg-lime text-ink rounded-bl-md' : 'bg-surface-raised rounded-br-md',
                )}
              >
                {message.text}
                <span
                  className={cn('mt-0.5 block text-[10.5px]', mine ? 'text-ink/60' : 'text-mute')}
                >
                  {shortDate(message.time)} · {clockTime(message.time)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={submit} className="border-line/60 flex gap-2 border-t p-3">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="پیام بنویس…"
          aria-label="پیام"
          className="border-line bg-ink focus:border-lime flex-1 rounded-full border px-4 text-sm outline-none"
        />
        <button
          type="submit"
          aria-label="ارسال"
          disabled={!text.trim()}
          className="bg-lime text-ink grid h-11 w-11 place-items-center rounded-full disabled:opacity-50"
        >
          <Icon name="send" className="h-5 w-5 -scale-x-100" />
        </button>
      </form>
    </div>
  );
}
