// 404 page (inside the light public layout).
import { LinkButton } from '@/components/site';

export default function NotFoundPage() {
  return (
    <div className="container-site grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-gold-deep text-8xl italic">404</p>
        <p className="text-cocoa mt-3">این صفحه پیدا نشد.</p>
        <LinkButton to="/" className="mt-6">
          بازگشت به خانه
        </LinkButton>
      </div>
    </div>
  );
}
