const groups = [...document.querySelectorAll('#publications details')];
const query = document.getElementById('query');
const count = document.getElementById('count');
const openBeforeSearch = groups.map(group => group.open);
function filterRecords() {
  const term = query.value.trim().toLowerCase();
  let matches = 0;
  groups.forEach((group, index) => {
    const entries = [...group.querySelectorAll('article')];
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = !entry.textContent.toLowerCase().includes(term);
      if (!entry.hidden) visible++;
    }
    matches += visible;
    group.hidden = visible === 0;
    group.open = term ? visible > 0 : openBeforeSearch[index];
  });
  count.textContent = matches ? matches + (matches === 1 ? ' entry' : ' entries') : 'No entries match your search.';
}
document.getElementById('filter').hidden = false;
query.addEventListener('input', filterRecords);
filterRecords();