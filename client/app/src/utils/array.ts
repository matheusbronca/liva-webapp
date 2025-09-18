export function shuffle(array: unknown[]) {
  let currentIndex = array.length;

  while (currentIndex !== 0) {
    // Pick a random index
    const randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // Swap elements
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
}
