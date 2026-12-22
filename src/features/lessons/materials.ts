import { architecture } from './content/architecture';
import { fundamentals } from './content/fundamentals';
import { interaction } from './content/interaction';
import { layout } from './content/layout';
import { native } from './content/native';
import { network } from './content/network';
import { production } from './content/production';
import { state } from './content/state';
import { lessons } from './curriculum';
import { material } from './material';

const rows = [...fundamentals, ...layout, ...interaction, ...state, ...architecture, ...network, ...native, ...production];
export const materials = new Map(rows.map((row) => [row.id, material(row)]));

if (rows.length !== materials.size || lessons.length !== materials.size || lessons.some(({ id }) => !materials.has(id))) {
  throw new Error('Every lesson must have exactly one curriculum entry.');
}
