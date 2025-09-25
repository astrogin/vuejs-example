import * as types from 'store/mutation-types';
import Vue from 'vue';

const state = {
  linkStyle: [],
};

const getters = {
  linkStyle: (state) => {
    return state.linkStyle;
  },
};

const mutations = {
  [types.ADD_LINKSTYLE](state, payload) {
    state.linkStyle.push(payload);
  },
  [types.REMOVE_LINKSTYLE](state, payload) {
    Vue.delete(state.linkStyle, payload);
  },
  [types.ADD_LINKSTYLE_HASH](state, payload) {
    state.linkStyleHash = payload;
  },
};

const actions = {
  addLinkStyle({dispatch, commit}, payload) {
    commit(types.ADD_LINKSTYLE, payload);
  },
  removeLinkStyle({dispatch, commit}, payload) {
    commit(types.REMOVE_LINKSTYLE, payload);
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
