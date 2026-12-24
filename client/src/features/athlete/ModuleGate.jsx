// Route wrapper: shows the page only when the athlete's program includes that module.
import { Link } from 'react-router-dom';
import { EmptyState, Loader } from '@/components/ui';
import { useMyModules } from './useMyModules';

export function ModuleGate({ module, children }) {
  const { has, isLoading } = useMyModules();
  if (isLoading) return <Loader />;
  if (has(module)) return children;
  return (
    <EmptyState title="این بخش در برنامه تو فعال نیست">
      برای فعال شدنش با مربی{' '}
      <Link to="/athlete/chat" className="text-sage">
        گفتگو کن
      </Link>
      .
    </EmptyState>
  );
}
