import { registerLocals } from '../../../services/i18n/register-locals'

import eng from './eng.json'
import heb from './heb.json'

export const PLAYGROUND_NS = 'Playground'

registerLocals(PLAYGROUND_NS, { eng, heb })
