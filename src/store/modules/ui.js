import * as types from 'store/mutation-types';
import _capitalize from 'lodash.capitalize';
import _isEmpty from 'lodash.isempty';

const state = {
  popupState: false,
  pageSettingsState: false,
  modalPublishedDontShow: false,
  libraryState: false,
  currentPopup: null,
  rightSidebar: {
    open: false,
    section: 'settings',
    tab: 'Style',
  },
  rulersState: true,
  guides: 'free',
  toolObject: {
    open: false,
    type: '',
    id: '',
    object: {},
  },
};

const getters = {
  sidebarState: (state) => state.rightSidebar,
  popupState: (state) => state.popupState,
  currentPopup: (state) => state.currentPopup,
  guidesClass: (state) => {
    return `s-${state.guides}`;
  },
  guidesState: (state) => state.guides,
  rulersState: (state) => state.rulersState,
  issetGuides: (state) => (element) => state.guides === element,
  pageSettingsState: (state) => state.pageSettingsState,
  libraryState: (state) => state.libraryState,
  toolsElement: (state) => state.toolObject,
  modalPublishedDontShow: (state) => state.modalPublishedDontShow,
};

const actions = {
  getObjectTool({commit}, payload) {
    commit(types.SET_SELECTED_GRID_ELEMENT, payload);
    commit(types.GET_OBJECT_TOOL, payload);
  },
  openSidebar({commit}, payload) {
    commit(types.OPEN_SIDEBAR, payload);
  },
  togglePopup({commit}) {
    commit(types.TOGGLE_POPUP);
  },
  setPopup({commit}, payload) {
    commit(types.SET_POPUP, payload);
  },
  closePopup({commit}) {
    commit(types.CLOSE_POPUP);
  },
  togglePageSettings({commit}) {
    commit(types.TOGGLE_PAGE_SETTINGS);
  },
  toggleLibrary({commit}) {
    commit(types.TOGGLE_LIBRARY);
  },
  toggleSidebar({commit}, payload) {
    commit(types.TOGGLE_SIDEBAR, payload);
  },
  toggleGuides({commit}, payload) {
    commit(types.TOGGLE_GUIDES, payload);
  },
  updateGuides({commit, getters, rootGetters}, payload) {
    if ((rootGetters.toolsElement.type !== payload) && payload !== 'free') {
      commit(types.UNSET_OBJECT_TOOL);
    }
    commit(types.UPDATE_GUIDES, payload);
  },
  toggleDontShowPublish({commit}) {
    commit(types.DONT_SHOW_PUBLISH);
  },
};

const mutations = {
  [types.GET_OBJECT_TOOL](state, payload) {
    let {type, id, object} = payload;

    state.rightSidebar.open = false;

    state.toolObject = {
      open: true,
      type: type,
      id: id,
      object: object,
    };
  },
  [types.UNSET_OBJECT_TOOL](state) {
    state.toolObject = {
      open: false,
      type: '',
      id: '',
      object: {},
    };
  },

  [types.SET_POPUP](state, payload) {
    state.popupState = true;
    state.currentPopup = payload;
  },

  [types.TOGGLE_POPUP](state) {
    state.popupState = !state.popupState;
    state.rightSidebar = {
      open: true,
      section: 'popups',
      tab: 'Style',
    };
  },
  [types.CLOSE_POPUP](state) {
    state.currentPopup = null;
    state.popupState = false;
  },

  [types.TOGGLE_GUIDES](state) {
    state.rulersState = !state.rulersState;
  },

  [types.TOGGLE_PAGE_SETTINGS](state) {
    state.pageSettingsState = !state.pageSettingsState;
    state.rightSidebar = {
      open: true,
      section: 'page',
      tab: 'Style',
    };
  },

  [types.TOGGLE_LIBRARY](state) {
    state.libraryState = !state.libraryState;
    state.rightSidebar = {
      open: true,
      section: 'library',
      tab: 'style',
    };

    this.dispatch('savePage');
  },
  [types.TOGGLE_SIDEBAR](state, payload) {
    let {section, tab} = !_isEmpty(payload) ?
      payload : {section: 'settings', tab: 'style'};

    state.rightSidebar = {
      open: !state.rightSidebar.open,
      section: section,
      tab: _capitalize(tab),
    };

    state.popupState = false;
    state.pageSettingsState = false;

    this.dispatch('savePage');
  },
  [types.OPEN_SIDEBAR](state, payload) {
    let {section, tab, library} = !_isEmpty(payload) ?
      payload : {section: 'settings', tab: 'style'};

    state.libraryState = library;

    state.rightSidebar = {
      open: true,
      section: section,
      tab: _capitalize(tab),
    };
  },
  [types.DONT_SHOW_PUBLISH](state) {
    state.modalPublishedDontShow = !state.modalPublishedDontShow;
  },
  [types.UPDATE_GUIDES](state, payload) {
    state.guides = payload === state.guides ? 'free' : payload;
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
