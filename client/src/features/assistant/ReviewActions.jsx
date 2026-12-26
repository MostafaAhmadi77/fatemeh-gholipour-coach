// Coach decision: rate + feedback, then approve & send / ask for a rewrite / reject.
// Rating and feedback feed the assistant's memory (style guide + examples).
import { useState } from 'react';
import { Button, Card, CardTitle, Icon, TextAreaField } from '@/components/ui';
import { RatingInput } from './RatingInput';

export function ReviewActions({ request, busy, onApprove, onRevise, onReject, onRate }) {
  const [rating, setRating] = useState(request.rating ?? null);
  const [feedback, setFeedback] = useState(request.feedback ?? '');
  const [comment, setComment] = useState('');
  const done = request.status === 'approved' || request.status === 'rejected';

  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>بررسی و تصمیم</CardTitle>
      <div className="flex flex-col gap-2">
        <p className="text-soft text-[13px] font-medium">امتیاز شما به این خروجی</p>
        <RatingInput value={rating} onChange={setRating} />
      </div>
      <TextAreaField
        label="بازخورد برای یادگیری دستیار (اختیاری)"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="مثلاً برای مبتدی‌ها حجم کمتر؛ همیشه فیس‌پول در روز بالاتنه"
      />

      {done ? (
        <Button
          variant="outline"
          className="self-start"
          disabled={busy || !rating}
          onClick={() => onRate({ rating, feedback })}
        >
          <Icon name="star" className="h-4 w-4" /> ثبت امتیاز و بازخورد
        </Button>
      ) : (
        <>
          <Button size="lg" disabled={busy} onClick={() => onApprove({ rating, feedback })}>
            <Icon name="send" className="h-5 w-5" /> تأیید و ارسال برای شاگرد
          </Button>
          <div className="border-line flex flex-col gap-2 border-t pt-4">
            <TextAreaField
              label="درخواست بازنویسی"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="چه چیزی باید عوض شود؟ مثلاً حجم کمتر، بدون پرش، روز سوم بیشتر سرینی"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                disabled={busy || !comment.trim()}
                onClick={() => onRevise(comment.trim())}
              >
                <Icon name="sparkle" className="h-4 w-4" /> درخواست بازنویسی
              </Button>
              <Button
                variant="danger"
                disabled={busy}
                onClick={() => onReject(comment.trim() || feedback.trim())}
              >
                رد برنامه
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
