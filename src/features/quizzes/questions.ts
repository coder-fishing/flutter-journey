import 'server-only';

import { questions as fundamentals } from './content/fundamentals';
import { questions as layout } from './content/ui-layout';
import { questions as interaction } from './content/interaction-navigation';
import { questions as state } from './content/state-management';
import { questions as architecture } from './content/clean-architecture';
import { questions as networking } from './content/networking-storage';
import { questions as native } from './content/native-integration';
import { questions as production } from './content/testing-production';
import type { QuestionRow } from './question-row';

export const questionRows: Readonly<Record<string, readonly QuestionRow[]>> = {
  fundamentals,
  'ui-layout': layout,
  'interaction-navigation': interaction,
  'state-management': state,
  'clean-architecture': architecture,
  'networking-storage': networking,
  'native-integration': native,
  'testing-production': production,
};
