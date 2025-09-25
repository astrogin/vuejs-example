import {mapGetters} from 'vuex';

export const selectedSidebarTab = {
  computed: {
    ...mapGetters([
      'sidebarState',
    ]),
    selectedItem() {
      return this.sidebarState.tab;
    },
  },
};
