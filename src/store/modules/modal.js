import {MODAL_SET_TYPE, MODAL_SET_CONTENT} from 'store/mutation-types';

const state = {
  type: 'none', // none, error, img, youtube, iframe
  content: '',
};

const getters = {
  modalType: (state) => state.type,
  modalContent: (state) => state.content,
};

const actions = {
  setModalType({commit}, type) {
    commit(MODAL_SET_TYPE, type);
  },
  setModalContent({commit}, content) {
    commit(MODAL_SET_CONTENT, content);
  },
  setModalImage({dispatch}, url) {
    dispatch('setModalType', 'img');
    dispatch('setModalContent', url);
  },
  setModalYoutube({dispatch}, url) {
    dispatch('setModalType', 'youtube');
    dispatch('setModalContent', url);
  },
  setModalFrame({dispatch}, url) {
    dispatch('setModalType', 'iframe');
    dispatch('setModalContent', url);
  },
  setModalError({dispatch}) {
    dispatch('setModalType', 'error');
  },
  hideModal({dispatch}) {
    dispatch('setModalType', 'none');
  },
};

const mutations = {
  [MODAL_SET_TYPE](state, type) {
    state.type = type;
  },
  [MODAL_SET_CONTENT](state, content) {
    state.content = content;
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
