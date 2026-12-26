// A numbered section of the printable program. The title is glued to the first block
// (one .pdf-avoid wrapper) so a page never ends right after a heading.
import { Children } from 'react';
import { toPersianDigits } from '@/utils/digits';

export function PdfSection({ index, title, children }) {
  const [first, ...rest] = Children.toArray(children);
  return (
    <section className="pdf-section">
      <div className="pdf-avoid">
        <h2 className="pdf-section-title">
          <span className="pdf-index">{toPersianDigits(index)}</span>
          <span className="pdf-title-text">{title}</span>
          <span className="pdf-rule" />
        </h2>
        {first}
      </div>
      {rest}
    </section>
  );
}
