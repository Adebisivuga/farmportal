import * as migration_20261110_210833_initial from './20261110_210833_initial';
import * as migration_20261210_183844 from './20261210_183844';
import * as migration_20261211_094216 from './20261211_094216';
import * as migration_20261212_163000 from './20261212_163000';
import * as migration_20261212_180000 from './20261212_180000';

export const migrations = [
  {
    up: migration_20261110_210833_initial.up,
    down: migration_20261110_210833_initial.down,
    name: '20261110_210833_initial',
  },
  {
    up: migration_20261210_183844.up,
    down: migration_20261210_183844.down,
    name: '20261210_183844'
  },
  {
    up: migration_20261211_094216.up,
    down: migration_20261211_094216.down,
    name: '20261211_094216'
  },
  {
    up: migration_20261212_163000.up,
    down: migration_20261212_163000.down,
    name: '20261212_163000'
  },
  {
    up: migration_20261212_180000.up,
    down: migration_20261212_180000.down,
    name: '20261212_180000'
  },
];
