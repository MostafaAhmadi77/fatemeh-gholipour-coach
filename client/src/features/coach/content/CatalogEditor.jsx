// List of courses or program types with add / edit / delete. Changes appear on the public site.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, Icon, Modal } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useCatalog, useCatalogEditor } from '@/hooks/api/useCatalog';
import { formatPrice } from '@/utils/formatPrice';
import { CATALOG_KINDS } from './catalogFields';
import { CatalogItemForm } from './CatalogItemForm';

export function CatalogEditor({ kind }) {
  const config = CATALOG_KINDS[kind];
  const catalog = useCatalog();
  const { save, remove } = useCatalogEditor(kind);
  const toast = useToast();
  const [editing, setEditing] = useState(null); // item being edited (new item = no id)
  const items = catalog[kind] ?? [];
  const categoryLabel = (id) => config.categories.find((c) => c.id === id)?.label ?? id;

  async function handleSave(item) {
    try {
      await save.mutateAsync(item);
      setEditing(null);
      toast('ذخیره شد و در سایت نمایش داده می‌شود ✅');
    } catch (error) {
      toast(error.message);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`«${item.title}» حذف شود؟`)) return;
    await remove.mutateAsync(item.id);
    toast('حذف شد');
  }

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Link
          to={config.publicPath}
          target="_blank"
          className="text-sage flex items-center gap-1 text-xs"
        >
          <Icon name="eye" className="h-4 w-4" /> مشاهده در سایت
        </Link>
        <Button size="sm" onClick={() => setEditing(config.blank())}>
          <Icon name="plus" className="h-4 w-4" /> افزودن
        </Button>
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id} className="bg-ink/60 flex flex-wrap items-center gap-3 rounded-2xl p-3">
            <div className="min-w-0 flex-1">
              <b>{item.title}</b>
              <div className="text-mute mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                <Badge tone="mute">{categoryLabel(item.category)}</Badge>
                {formatPrice(item.price)} تومان
                {item.featured && <Badge>ویژه</Badge>}
              </div>
            </div>
            <Button size="sm" variant="ghost" onClick={() => setEditing(item)}>
              <Icon name="edit" className="h-4 w-4" /> ویرایش
            </Button>
            <Button size="sm" variant="danger" onClick={() => handleDelete(item)} aria-label="حذف">
              <Icon name="trash" className="h-4 w-4" />
            </Button>
          </li>
        ))}
      </ul>
      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? 'ویرایش' : 'افزودن'}
      >
        {editing && (
          <CatalogItemForm
            key={editing.id ?? 'new'}
            kind={kind}
            item={editing}
            busy={save.isPending}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>
    </Card>
  );
}
