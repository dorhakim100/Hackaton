import { registerLocals } from '../../../../services/i18n/register-locals'

import eng from './eng.json'
import heb from './heb.json'

export const SUSPENSE_DEMO_NS = 'SuspenseDemo'

registerLocals(SUSPENSE_DEMO_NS, { eng, heb })
