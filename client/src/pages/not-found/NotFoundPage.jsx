// 404 page.
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-lime text-6xl font-black">۴۰۴</p>
        <p className="text-mute mt-2">این صفحه پیدا نشد.</p>
        <Link to="/" className="text-lime mt-4 inline-block">
          بازگشت به خانه
        </Link>
      </div>
    </div>
  );
}
