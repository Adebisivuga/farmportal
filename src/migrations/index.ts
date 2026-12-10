import * as migration_20261110_210833_initial from './20261110_210833_initial';
import * as migration_20261210_183844 from './20261210_183844';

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
];
