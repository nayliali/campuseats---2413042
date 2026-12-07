

export function sortItems(items, sortBy) {
  // We use [...items] to copy the array so we don't mutate the original input
  const sorted = [...items];

  if (sortBy === 'price-low') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    // Sort by popularity number (highest first)
    sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  // If it's 'default', we return the unmodified copy
  return sorted;
}