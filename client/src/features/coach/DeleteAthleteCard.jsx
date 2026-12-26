// Coach deletes an athlete for good (asks twice), then goes back to the athletes list.
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardTitle } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useDeleteAthlete } from '@/hooks/api/useAthletes';

export function DeleteAthleteCard({ athlete }) {
  const toast = useToast();
  const navigate = useNavigate();
  const remove = useDeleteAthlete(athlete.id);

  async function confirmDelete() {
    const ok = window.confirm(
      `«${athlete.name}» و همه اطلاعاتش (برنامه، چت، نوبت‌ها، آزمایش‌ها) حذف شود؟ این کار برگشت ندارد.`,
    );
    if (!ok) return;
    try {
      await remove.mutateAsync();
      toast(`${athlete.name} حذف شد`);
      navigate('/coach/athletes');
    } catch (e) {
      toast(e.message);
    }
  }

  return (
    <Card>
      <CardTitle className="mb-1">حذف شاگرد</CardTitle>
      <p className="text-mute mb-3 text-xs">شاگرد و همه اطلاعاتش برای همیشه پاک می‌شود.</p>
      <Button
        size="sm"
        variant="outline"
        className="self-start border-red-400/50 text-red-300"
        onClick={confirmDelete}
        disabled={remove.isPending}
      >
        حذف این شاگرد
      </Button>
    </Card>
  );
}
