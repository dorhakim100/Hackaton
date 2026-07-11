import { store } from '../store'
import {
  SET_PREFS,
  LOADING_START,
  LOADING_DONE,
} from '../reducers/system.reducer'
import { Prefs } from '../../types/system/Prefs'
import { systemService } from '../../services/system/system.service'

export function setPrefs(prefs: Prefs) {
  systemService.setPrefs(prefs)
  store.dispatch({ type: SET_PREFS, prefs })
}

export function loadingStart() {
  store.dispatch({ type: LOADING_START })
}

export function loadingDone() {
  store.dispatch({ type: LOADING_DONE })
}
