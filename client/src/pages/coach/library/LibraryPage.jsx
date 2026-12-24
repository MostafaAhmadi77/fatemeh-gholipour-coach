// "/coach/library" — all moves (built-in + custom), 3D preview, delete custom moves.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, Icon, PageHeader } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useDeleteMove, useMoves } from '@/hooks/api/useMoves';
import { MoveViewerModal } from '@/features/three';

export default function LibraryPage() {
  const toast = useToast();
  const { moves } = useMoves();
  const deleteMove = useDeleteMove();
  const [previewMove, setPreviewMove] = useState(null);

  async function remove(move) {
    if (!window.confirm(`«${move.name}» حذف شود؟`)) return;
    await deleteMove.mutateAsync(move.id);
    toast('حرکت حذف شد');
  }

  return (
    <div>
      <PageHeader
        title="کتابخانه حرکات"
        subtitle="حرکات آماده و حرکات اختصاصی خودت. هر حرکت را سه‌بعدی ببین."
        actions={
          <Link to="/coach/studio">
            <Button size="sm">
              <Icon name="plus" className="h-4 w-4" /> حرکت جدید در استودیو
            </Button>
          </Link>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {moves.map((move) => (
          <Card key={move.id} className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <b className="text-lg">{move.name}</b>
              {move.custom ? <Badge tone="mute">{move.seq ? 'از ویدیو' : 'اختصاصی'}</Badge> : null}
            </div>
            <Badge className="self-start">{move.muscle}</Badge>
            <p className="text-mute flex-1 text-sm leading-7">{move.cue}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" onClick={() => setPreviewMove(move)}>
                <Icon name="cube" className="h-4 w-4" /> نمایش سه‌بعدی
              </Button>
              {move.custom && (
                <Button size="sm" variant="danger" onClick={() => remove(move)} aria-label="حذف">
                  <Icon name="trash" className="h-4 w-4" />
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
      <MoveViewerModal move={previewMove} onClose={() => setPreviewMove(null)} />
    </div>
  );
}
