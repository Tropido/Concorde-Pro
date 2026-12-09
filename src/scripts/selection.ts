export interface SelectionItem {
  slug: string;
  name: string;
  finish: string;
  qty: number;
  category: string;
  image?: string;
}

const STORAGE_KEY = 'concorde_selection_v1';

export function getSelection(): SelectionItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.slug === 'string' &&
        typeof item.name === 'string' &&
        typeof item.qty === 'number' &&
        item.qty > 0
    );
  } catch {
    return [];
  }
}

function saveSelection(items: SelectionItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore private-mode / storage quota errors gracefully
  }
  window.dispatchEvent(new CustomEvent('concorde:selection-changed', { detail: items }));
}

export function getTotalCount(items: SelectionItem[] = getSelection()): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function addToSelection(item: Omit<SelectionItem, 'qty'> & { qty?: number }): SelectionItem[] {
  const items = getSelection();
  const qty = Math.max(1, item.qty ?? 1);
  const idx = items.findIndex((x) => x.slug === item.slug && x.finish === item.finish);
  if (idx >= 0) {
    items[idx].qty += qty;
  } else {
    items.push({
      slug: item.slug,
      name: item.name,
      finish: item.finish,
      qty,
      category: item.category,
      image: item.image,
    });
  }
  saveSelection(items);
  announceSelectionChange(item.name);
  return items;
}

export function updateSelectionQty(slug: string, finish: string, qty: number): SelectionItem[] {
  let items = getSelection();
  if (qty <= 0) {
    items = items.filter((x) => !(x.slug === slug && x.finish === finish));
  } else {
    items = items.map((x) => (x.slug === slug && x.finish === finish ? { ...x, qty } : x));
  }
  saveSelection(items);
  return items;
}

export function removeFromSelection(slug: string, finish: string): SelectionItem[] {
  const items = getSelection().filter((x) => !(x.slug === slug && x.finish === finish));
  saveSelection(items);
  return items;
}

export function clearSelection(): void {
  saveSelection([]);
}

export function formatSelectionLines(items: SelectionItem[] = getSelection()): string {
  if (!items.length) return '';
  return items
    .map((item) => `- ${item.qty} × ${item.name}${item.finish ? ` (${item.finish})` : ''}`)
    .join('\n');
}

function announceSelectionChange(productName: string): void {
  const region = document.getElementById('selection-live-region');
  if (!region) return;
  const tpl = region.dataset.addedLabel || 'Ajouté à votre sélection';
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = `${productName} — ${tpl}`;
  });
}

export function bindQuickAddButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-quick-add]').forEach((btn) => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const slug = btn.dataset.slug || '';
      const name = btn.dataset.name || '';
      const finish = btn.dataset.finish || '';
      const category = btn.dataset.category || '';
      const image = btn.dataset.image || '';
      if (!slug || !name) return;

      addToSelection({ slug, name, finish, category, image, qty: 1 });

      const original = btn.dataset.labelDefault || btn.textContent || '+ Ajouter';
      const addedLabel = btn.dataset.labelAdded || 'Ajouté ✓';
      btn.textContent = addedLabel;
      btn.classList.add('is-added');
      window.setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('is-added');
      }, 1500);
    });
  });
}
