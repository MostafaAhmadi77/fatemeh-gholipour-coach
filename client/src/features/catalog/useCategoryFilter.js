// Category menu state for a list: returns the menu items (with counts, "همه" first) and the
// filtered list. The chosen category is kept in the URL (?cat=...) so it survives refresh/back.
import { useSearchParams } from 'react-router-dom';

export function useCategoryFilter(items, categories, field = 'category') {
  const [params, setParams] = useSearchParams();
  const active = params.get('cat') ?? 'all';

  const menu = [
    { id: 'all', label: 'همه', count: items.length },
    ...categories.map((c) => ({ ...c, count: items.filter((i) => i[field] === c.id).length })),
  ].filter((c) => c.id === 'all' || c.count > 0);

  const setActive = (id) =>
    setParams(id === 'all' ? {} : { cat: id }, { replace: true, preventScrollReset: true });

  const filtered = active === 'all' ? items : items.filter((i) => i[field] === active);
  return { menu, active, setActive, filtered };
}
