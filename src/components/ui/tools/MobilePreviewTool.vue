<template>
  <div class="menu-box-select">
    <tooltip title="Viewport">
      <div
        :class="toggleButtonClass"
        class="rb_btn el"
        @click="toggleTool">
        <img v-show="selectedDevice === 'desktop'"
             src="~assets/img/desktop-default.svg">
        <img v-show="selectedDevice === 'tablet'"
             src="~assets/img/table-default.svg">
        <img v-show="selectedDevice === 'mobile'"
             src="~assets/img/mobile-default.svg">
      </div>
    </tooltip>
    <div
      v-clickoutside="clickout"
      v-if="currentDropDown === 'openViewport'"
      class="select-viewport" >
      <label
        class="control control-viewport"
        @click="openPreview('tablet')">
        <div
          :class="{'selected': selectedDevice === 'tablet'}"
          class="control__btn-checkbox control__btn-viewport-tablet"/>
      </label>
      <label
        class="control control-viewport"
        @click="openPreview('mobile')">
        <div
          :class="{'selected': selectedDevice === 'mobile'}"
          class="control__btn-checkbox control__btn-viewport-mobile" />
      </label>
      <label
        class="control control-viewport"
        @click="openPreview('desktop')">
        <div
          :class="{'selected': selectedDevice === 'desktop'}"
          class="control__btn-checkbox control__btn-viewport-desktop" />
      </label>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import Clickoutside from 'element-ui/src/utils/clickoutside';
  import Tooltip from 'parts/Tooltip';

  export default {
    components: {
      Tooltip,
    },
    directives: {
      Clickoutside,
    },
    props: {
      currentDropDown: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        openViewport: false,
      };
    },
    computed: {
      ...mapGetters([
        'selectedDevice',
      ]),
      toggleButtonClass() {
        let str = '';
        if (this.openViewport) {
          str += 'current';
        }
        str += this.selectedDevice;
        return str;
      },
    },
    methods: {
      ...mapActions([
        'setSelectedDevice',
        'updateResolution',
        'openMobilePreview',
      ]),
      toggleTool() {
        this.$emit('toggle-tool');
      },
      clickout() {
        this.$emit('clickout');
      },
      openPreview(deviceType) {
        this.openMobilePreview(deviceType);
      },
    },
  };
</script>
