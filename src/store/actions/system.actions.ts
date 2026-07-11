import { store } from '../store'
import {
  SET_PREFS,
  LOADING_START,
  LOADING_DONE,
} from '../reducers/system.reducer'
import { Prefs } from '../../types/system/Prefs'

export function setPrefs(prefs: Prefs) {
  store.dispatch({ type: SET_PREFS, prefs })
}

export function loadingStart() {
  store.dispatch({ type: LOADING_START })
}

export function loadingDone() {
  store.dispatch({ type: LOADING_DONE })
}
