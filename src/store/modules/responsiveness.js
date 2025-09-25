import * as types from 'store/mutation-types';
import {DEFAULT_RESOLUTIONS} from 'config/responsive';

const state = {
  selectedDevice: 'desktop',
  resolution: 0,
  resolutionMode: false,
};

const getters = {
  selectedDevice: (state) => {
    return state.selectedDevice;
  },
  resolution: (state) => state.resolution,
  isResolutionMode: (state) => state.resolutionMode,
};

const actions = {
  setSelectedDevice({commit, dispatch}, payload) {
    commit(types.SET_SELECTED_DEVICE, payload);
    dispatch('updateResolution', DEFAULT_RESOLUTIONS[payload]);
  },
  updateResolution({commit}, payload) {
    commit(types.UPDATE_RESOLUTION, payload);
  },
  resolveDevice({commit}, payload) {
    let detectedResolution = payload;
    if (detectedResolution <= DEFAULT_RESOLUTIONS.mobile) {
      commit('SET_SELECTED_DEVICE', 'mobile');
    } else if (
      detectedResolution > DEFAULT_RESOLUTIONS.mobile &&
      detectedResolution <= DEFAULT_RESOLUTIONS.tablet
    ) {
      commit('SET_SELECTED_DEVICE', 'tablet');
    } else {
      commit('SET_SELECTED_DEVICE', 'desktop');
    }
  },
  openMobilePreview({commit, dispatch}, payload) {
    dispatch('setSelectedDevice', payload);
    commit(types.OPEN_MOBILE_PREVIEW);
  },
  closeMobilePreview({commit, dispatch, getters}) {
    commit('CLOSE_MOBILE_PREVIEW');
    dispatch('updateResolution', DEFAULT_RESOLUTIONS[getters.selectedDevice]);
  },
};

const mutations = {
  [types.SET_SELECTED_DEVICE](state, payload) {
    state.selectedDevice = payload;
  },
  [types.OPEN_MOBILE_PREVIEW](state) {
    state.resolutionMode = true;
  },
  [types.CLOSE_MOBILE_PREVIEW](state) {
    state.resolutionMode = false;
  },
  [types.UPDATE_RESOLUTION](state, payload) {
    state.resolution = payload;
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
