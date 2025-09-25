import {ALERT_SHOW} from '../mutation-types';
import * as ALERT_TYPES from '../../config/alert-types';

const state = {
  state: false,
  class: '',
  message: '',
  timerID: -1,
};

const getters = {
  getAlertState: (state) => state.state,
  getAlertClass: (state) => state.class,
  getAlertMessage: (state) => state.message,
};

const mutations = {
  [ALERT_SHOW](state, payload) {
    const {alertClass, message} = payload;
    state.state = true;
    state.class = alertClass;
    state.message = message;

    if (state.timerID !== -1) {
      clearTimeout(state.timerID);
    }

    state.timerID = setTimeout(() => {
      state.state = false;
    }, 3000);
  },
};

const actions = {
  showAlert({commit}, payload) {
    commit(ALERT_SHOW, payload);
  },
  showSuccessAlert({dispatch}, payload) {
    dispatch('showAlert', {alertClass: ALERT_TYPES.SUCCESS, message: payload});
  },
  showErrorAlert({dispatch}, payload) {
    dispatch('showAlert', {alertClass: ALERT_TYPES.ERROR, message: payload});
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
