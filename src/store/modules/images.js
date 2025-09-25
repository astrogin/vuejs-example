import * as types from 'store/mutation-types';

const state = {
  uploadedImages: [],
};

const getters = {
  uploadedImages: (state) => {
    return state.uploadedImages;
  },
};

const mutations = {
  [types.ADD_UPLOADED_IMAGE](state, payload) {
    let {image} = payload;
    state.uploadedImages.push(image);
  },
  [types.REMOVE_UPLOADED_IMAGE](state, payload) {
    // console.log('REMOVE_UPLOADED_IMAGE');
  },
};

const actions = {
  addImage({dispatch, commit}, payload) {
    commit(types.ADD_UPLOADED_IMAGE, payload);
  },
  removeImage({dispatch, commit}, payload) {
    commit(types.REMOVE_UPLOADED_IMAGE, payload);
  },
};

export default {
  state,
  getters,
  mutations,
  actions,
};
