/* Browser-only exploratory sweep. The reference is used solely for scoring. */
(() => {
  const run = document.getElementById('run-sweep');
  const output = document.getElementById('sweep-results');
  const summary = document.getElementById('sweep-summary');
  function sweep() {
    let seed = Number(document.getElementById('sweep-seed').value);
    if (!Number.isInteger(seed) || seed < 1 || seed > 4294967295) {
      summary.textContent = 'Enter a seed between 1 and 4294967295.';
      return;
    }
    let state = seed >>> 0;
    const rng = () => { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return state >>> 0; };
    const reference = E.encode(E.initial(seed)).words;
    const trials = 80;
    const rows = [];
    for (let faults = 0; faults <= 4; faults++) {
      let exact = 0, rejected = 0, other = 0;
      for (let trial = 0; trial < trials; trial++) {
        const damaged = reference.slice(), used = new Set();
        while (used.size < faults) used.add(rng() % damaged.length);
        for (const i of used) damaged[i] ^= 1 + (rng() % 255);
        const decoded = E.decode(damaged);
        if (decoded.words && E.equal(decoded.words, reference)) exact++;
        else if (decoded.status === 'rejected') rejected++;
        else other++;
      }
      rows.push({faults, exact, rejected, other});
    }
    output.replaceChildren();
    for (const row of rows) {
      const line = document.createElement('div'); line.className = 'sweep-row';
      const label = document.createElement('span'); label.textContent = `${row.faults} ${row.faults === 1 ? 'word' : 'words'}`;
      const bars = document.createElement('div'); bars.className = 'sweep-bar';
      for (const [type, value] of [['exact', row.exact], ['rejected', row.rejected], ['other', row.other]]) {
        const bar = document.createElement('span'); bar.className = type; bar.style.width = `${100 * value / trials}%`; bars.append(bar);
      }
      const value = document.createElement('span'); value.className = 'sweep-count'; value.textContent = `${row.exact} / ${row.rejected} / ${row.other}`;
      line.append(label, bars, value); output.append(line);
    }
    summary.textContent = `Seed ${seed}; ${trials} independent sampled patterns per row. Counts are exact recovery / rejected / other. Each pattern changes distinct words; other includes undetected or incorrect results.`;
  }
  run.addEventListener('click', sweep);
  sweep();
})();
