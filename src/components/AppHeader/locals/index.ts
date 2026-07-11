import { registerLocals } from '../../../services/i18n/register-locals'

import eng from './eng.json'
import heb from './heb.json'

export const APP_HEADER_NS = 'AppHeader'

registerLocals(APP_HEADER_NS, { eng, heb })
