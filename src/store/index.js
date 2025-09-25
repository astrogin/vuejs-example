import Vue from 'vue';
import Vuex from 'vuex';
import * as types from './mutation-types';

import grid from './modules/grid';
import linkstyle from './modules/linkstyle';
import colorLibrary from './modules/libraries/colorLibrary';
import images from './modules/images';
import audio from './modules/audio';
import alerts from './modules/alerts';
import ui from './modules/ui';
import modal from './modules/modal';
import responsiveness from './modules/responsiveness';

import {COMPONENTS_CONFIG} from 'config/components';
import {COMMON_DATA} from 'config/common-data';
import {undoRedoPlugin} from 'plugins/undoRedoPlugin';

import forEach from 'lodash.foreach';

Vue.use(Vuex);

const store = new Vuex.Store({
  modules: {
    grid,
    colorLibrary,
    linkstyle,
    images,
    audio,
    alerts,
    ui,
    modal,
    responsiveness,
  },
  strict: false,
  plugins: [undoRedoPlugin],
  state: {
    static: false,
    pageSettings: {},
    userSettings: {},
    page: {
      style: COMPONENTS_CONFIG.page,
      settings: {},
      fonts: COMMON_DATA['font-family'],
    },
  },
  actions: {
    savePage({commit, state}) {
      Vue.axios.put('/pages/' + window.pageId, {
        settings: JSON.stringify(state),
      }).then(() => {
        window.hasUnsavedChanges = false;
      });
    },
    setStatic({commit}, payload) {
      commit(types.SET_STATIC, payload);
    },
    updateGoogleFonts({commit}) {
      commit(types.UPDATE_PAGE_FONTS);
    },
  },
  getters: {
    userSettings: (state) => {
      return state.userSettings;
    },

    pageSettings: (state) => {
      return state.pageSettings;
    },

    isStatic: (state) => {
      return state.static;
    },

    pageStyle: (state) => {
      return state.page.style;
    },
  },
  mutations: {
    // usls
    [types.SET_STATIC](state, payload) {
      state.static = payload;
    },

    // Page
    [types.UPDATE_PAGE_FONTS](state) {
      // state.page.fonts = payload;
      let storeStr = JSON.stringify(state);

      let weights = [];
      let foundWeights = [
        ...new Set(storeStr.match(/"font-weight":"?([0-9]+)"?/g)),
      ];

      forEach(foundWeights, function(value, key) {
        weights.push(value.match(/"font-weight":"?([0-9]+)"?/)[1]);
      });

      let weightsStr = ':' + [...new Set(weights.sort())].join(',');

      let fonts = ['Open Sans' + weightsStr];
      let foundFonts = [
        ...new Set(storeStr.match(/"font-family":"([a-zA-Z \s]+)"/g)),
      ];

      forEach(foundFonts, function(value, key) {
        fonts.push(
          value.match(/"font-family":"([a-zA-Z \s]+)"/)[1] + weightsStr
        );
      });

      state.page.fonts = [...new Set(fonts.sort())].join('|');
    },
  },
});

export default store;
