export function resetGame() {
  return {
    squares: Array(9).fill(null),
    isXNext: true
  };
}