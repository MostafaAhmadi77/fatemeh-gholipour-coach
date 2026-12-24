// Coach dashboard: messages from the public contact form (click to expand, marks as read).
import { useState } from 'react';
import { Badge, Card, CardTitle, EmptyState, Icon } from '@/components/ui';
import { useContactRequests, useMarkContactRead } from '@/hooks/api/useContact';
import { timeAgo } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

export function ContactInbox() {
  const { data: requests = [], isLoading } = useContactRequests();
  const markRead = useMarkContactRead();
  const [openId, setOpenId] = useState(null);
  const unreadCount = requests.filter((r) => !r.read).length;

  function toggle(request) {
    setOpenId(openId === request.id ? null : request.id);
    if (!request.read) markRead.mutate(request.id);
  }

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <CardTitle>پیام‌های فرم تماس</CardTitle>
        {unreadCount > 0 && <Badge>{toPersianDigits(unreadCount)} جدید</Badge>}
      </div>
      {isLoading ? null : requests.length ? (
        <ul className="flex flex-col gap-1">
          {requests.slice(0, 10).map((request) => (
            <li key={request.id}>
              <button
                type="button"
                onClick={() => toggle(request)}
                className="hover:bg-surface-raised flex w-full items-start gap-3 rounded-xl p-2.5 text-start"
              >
                <span className="bg-lime/10 text-lime grid h-9 w-9 shrink-0 place-items-center rounded-xl">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <b className="truncate text-sm">{request.name}</b>
                    {!request.read && (
                      <span className="bg-lime h-2 w-2 rounded-full" aria-label="خوانده‌نشده" />
                    )}
                  </span>
                  <span className="text-mute block truncate text-xs">{request.topic}</span>
                  {openId === request.id && (
                    <span className="text-soft mt-2 block whitespace-pre-line text-sm">
                      {request.text}
                      {request.phone && (
                        <a
                          href={`tel:${request.phone}`}
                          dir="ltr"
                          className="text-lime mt-1 block"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {toPersianDigits(request.phone)}
                        </a>
                      )}
                    </span>
                  )}
                </span>
                <span className="text-mute shrink-0 text-xs">{timeAgo(request.at)}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="هنوز پیامی از فرم تماس نرسیده" />
      )}
    </Card>
  );
}
