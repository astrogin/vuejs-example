import {Http} from 'bootstrap/http';
import {hoverHack} from 'utils/utils.js';
import $ from 'jquery';

class InitializeState {
  constructor(vue) {
    this.vue = vue;
  }

  handle() {
    if (typeof window.vueBuilderState !== 'undefined') {
      this.initViewMode();
    } else {
      this.initEditMode();
    }
  }

  initEditMode() {
    Http.get('pages/' + window.pageId)
      .then((response) => {
        window.pageObject = response.data.page;

        if (response.data.settings !== null) {
          this.vue.$store.replaceState(
            (JSON.parse(response.data.settings))
          );
        }

        this.vue.isLoader = false;
        window.canRecord = true;
        this.vue.$bus.$emit('updateHead');
      }).catch(() => {
        this.vue.isLoader = false;
        window.canRecord = true;
      });

    hoverHack($);
  }

  initViewMode() {
    let state = (window.vueBuilderState);
    state.static = true;

    this.vue.$store.replaceState(state);
    this.vue.isLoader = false;
    this.vue.$bus.$emit('updateHead');
  }
}

export default InitializeState;
