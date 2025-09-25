<template>
  <div>
    <div v-if="sidebarState.section == 'library'">
      <div class="rb-right-open-section">
        <div
          :class="{'rb_btn-active': sidebarState.tab == 'Color'}"
          class="rb_btn el"
          @click="openSidebar({
            section: 'library',
            tab: 'color',
            library: true})">
          <img src="~assets/img/color-library-default.svg">
        </div>
        <div
          :class="{'rb_btn-active': sidebarState.tab == 'Text'}"
          class="rb_btn el"
          @click="openSidebar({
            section: 'library',
            tab: 'text',
            library: true})">
          <img src="~assets/img/text-library-default.svg">
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import {mapGetters, mapActions} from 'vuex';
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
    computed: {
      ...mapGetters([
        'toolsElement',
        'sidebarState',
        'popupState',
        'libraryState',
      ]),
    },
    methods: {
      ...mapActions([
        'removeRow',
        'removeContainer',
        'removeComponent',
        'copyRow',
        'copyContainer',
        'copyComponent',
        'openSidebar',
      ]),
    },
  };
</script>
