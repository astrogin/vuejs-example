import Vue from 'vue';
import {randomIdFromDate} from 'utils/utils';
import {
  LIBRARY_COLOR_ADD,
  LIBRARY_COLOR_REMOVE,
  LIBRARY_COLOR_ADD_COLOR,
  LIBRARY_COLOR_REMOVE_COLOR,
} from '../../mutation-types';


const state = {
  /*
    SCHEMA:
    libraries {
      iepii89m: {
        id: iepii89m,
        title: My super library,
        colors: [
          ff00ff,
          aa2ca2,
        ]
      }
    }
  */
  // Why object?
  // Section 2: Advanced
  // https://gist.github.com/brianboyko/91fdfb492071e743e389d84eee002342
  libraries: {}, // store all color libraries there
  librariesCount: 0,
};

const getters = {
  colorLibrariesCount: (state) => state.librariesCount,
  colorLibraries: (state) => state.libraries,
  simpleColorLib: (state) => {
    const arr = [];

    for (const key in state.libraries) {
      if (state.libraries.hasOwnProperty(key)) {
        arr.push({
          title: state.libraries[key].title,
          colors: state.libraries[key].colors,
        });
      }
    }

    return arr.length > 0 ? arr : null;
  },
};

const actions = {
  createColorLibrary: ({commit}, {title, colors}) => {
    const id = randomIdFromDate();
    const newLibrary = {id, title, colors};

    commit(LIBRARY_COLOR_ADD, {id, newLibrary});
  },

  removeColorLibrary: ({commit}, payload) => {
    commit(LIBRARY_COLOR_REMOVE, payload);
  },

  duplicateColorLibrary: ({dispatch}, payload) => {
    const libraryToDuplicate = state.libraries[payload];
    const title = libraryToDuplicate.title + ' copy';
    const newColors = libraryToDuplicate.colors.slice();
    dispatch('createColorLibrary', {title, colors: newColors});
  },

  addColorToLibrary: ({commit}, payload) => {
    commit(LIBRARY_COLOR_ADD_COLOR, payload);
  },

  deleteColorFromLibrary: ({commit}, payload) => {
    commit(LIBRARY_COLOR_REMOVE_COLOR, payload);
  },
};

const mutations = {
  [LIBRARY_COLOR_ADD](state, {id, newLibrary}) {
    state.librariesCount++;
    Vue.set(state.libraries, id, newLibrary);
  },

  [LIBRARY_COLOR_REMOVE](state, payload) {
    state.librariesCount--;
    Vue.delete(state.libraries, payload);
  },

  [LIBRARY_COLOR_ADD_COLOR](state, {id, color}) {
    const library = state.libraries[id];
    library.colors.push(color);
  },

  [LIBRARY_COLOR_REMOVE_COLOR](state, {id, index}) {
    const library = state.libraries[id];
    library.colors.splice(index, 1);
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
