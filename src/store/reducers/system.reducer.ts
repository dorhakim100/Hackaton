import { Prefs } from '../../types/system/Prefs'
import { getDefaultsPrefs } from '../../services/system/system.service'

export const SET_PREFS = 'SET_PREFS'
export const LOADING_START = 'LOADING_START'
export const LOADING_DONE = 'LOADING_DONE'

export interface SystemState {
  isLoading: boolean
  prefs: Prefs
}

const initialState: SystemState = {
  isLoading: false,
  prefs: getDefaultsPrefs(),
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function systemReducer(state = initialState, action: any = {}) {
  switch (action.type) {
    case LOADING_START:
      return { ...state, isLoading: true }
    case LOADING_DONE:
      return { ...state, isLoading: false }
    case SET_PREFS:
      return { ...state, prefs: action.prefs }
    default:
      return state
  }
}
