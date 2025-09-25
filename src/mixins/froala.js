import {mapGetters} from 'vuex';

export const froala = {
  computed: {
    ...mapGetters([
      'guidesState',
    ]),
  },
  methods: {
    edit() {
      if (this.guidesState === 'free' || this.guidesState === 'component') {
        this.isEditMode = true;
      }
    },
    cancelEdit() {
      if (this.isEditMode) {
        this.isEditMode = false;
      }
    },
  },
};
