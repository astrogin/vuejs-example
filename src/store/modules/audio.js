// import {ADD_AUDIOTRACK, REMOVE_AUDIOTRACK} from 'store/mutation-types';
// import {randomIdFromDate} from 'utils/utils';
// import Vue from 'vue';

const state = {
  /*
    SCHEMA:
    audioTracks {
      iepii89m: {
        id: iepii89m,
        source: My super library,
      }
    }
  */
  audioTracks: {},
  audioTracksCount: 0,
};

const getters = {
  // audioTracks: (state) => state.audioTracks,
};

const mutations = {
  // [ADD_AUDIOTRACK](state, audioTrack) {
    
  // },
  // [REMOVE_AUDIOTRACK](state, payload) {
    
  // },
};

const actions = {
  // addAudiotrack({commit}, trackObject) {
  //   commit(ADD_AUDIOTRACK, trackObject);
  // },
  // removeAudiotrack({commit}, payload) {
  //   commit(REMOVE_AUDIOTRACK, payload);
  // },
};

export default {
  state,
  getters,
  mutations,
  actions,
};
