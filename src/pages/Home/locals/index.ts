import { registerLocals } from '../../../services/i18n/register-locals'

import eng from './eng.json'
import heb from './heb.json'

export const HOME_NS = 'Home'

registerLocals(HOME_NS, { eng, heb })
