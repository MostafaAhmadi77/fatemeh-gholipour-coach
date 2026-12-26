// Toolbar above the printable program (hidden when printing): back, «دانلود PDF», «چاپ».
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Icon } from '@/components/ui';
import { downloadPdf } from './downloadPdf';

export function PrintToolbar({ docRef, fileName }) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function download() {
    setBusy(true);
    await downloadPdf(docRef.current, fileName);
    setBusy(false);
  }

  return (
    <div className="pdf-no-print bg-surface border-line sticky top-0 z-10 mb-6 border-b">
      <div className="mx-auto flex max-w-[794px] flex-wrap items-center gap-2 px-4 py-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <Icon name="back" className="h-4 w-4" /> بازگشت
        </Button>
        <span className="text-mute flex-1 text-xs">پیش‌نمایش PDF</span>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Icon name="printer" className="h-4 w-4" /> چاپ
        </Button>
        <Button size="sm" onClick={download} disabled={busy} data-testid="download-pdf">
          <Icon name="download" className="h-4 w-4" /> {busy ? 'در حال ساخت PDF…' : 'دانلود PDF'}
        </Button>
      </div>
    </div>
  );
}
