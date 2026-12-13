const Brine = window.Brine = {};

function createSeededCurrent(seed) {
  let current = (Number(seed) || 1) >>> 0;
  return () => {
    current ^= current << 13;
    current ^= current >>> 17;
    current ^= current << 5;
    return (current >>> 0) / 4294967296;
  };
}

function shuffleWithCurrent(items, random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

Object.assign(Brine, { createSeededCurrent, shuffleWithCurrent });
