<template>
  <div
    :class="mouseHoverClass"
    :reactive-mark="animSetMarkForReactive"
    class="popup">
    <div :style="popupInsideStyle" class="popup_inside">
      <popup-container
        v-for="(item, index) in popups"
        v-if="currentPopup == item.id"
        :id="item.id"
        :index="index"
        :settings="item.settings"
        :data="item"
        :type="item.type"
        :key="item.id" />
    </div>
    <div class="popup_close" @click="closePopup">
      <i class="icons8-delete-2"/>
    </div>
    <div v-html="popupStyle"/>
  </div>
</template>

<script>
  import Vue from 'vue';
  import { mapGetters, mapActions } from 'vuex';
  import { animations } from 'mixins/animations';
  import popupContainer from 'components/PopupContainer';
  import {
    getInlineStyles,
    getBackground,
    styleObjectToString,
  } from 'utils/utils';
  import _values from 'lodash.values';

  export default Vue.extend({
    components: {
      popupContainer,
    },
    mixins: [animations],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {

      };
    },
    computed: {
      ...mapGetters([
        'currentPopup',
      ]),
      popupContainer() {
        return this.$store.state.grid.containers[this.currentPopup];
      },
      settings() {
        if (!this.currentPopup) {
          return [];
        }

        return this.popupContainer.popupSettings;
      },
      popups() {
        return this.$store.getters.nPopups;
      },
      popupStyle() {
        if (!this.currentPopup) {
          return [];
        }

        const settings = this.popupContainer.popupSettings;

        const style = Object.assign({
          width: `${settings.width}px`,
          height: `${settings.height}px`,
          'margin-left': `${-(settings.width / 2)}px`,
          'margin-top': `${-(settings.height / 2)}px`,
          'border-style': settings['border-style'],
          'border-color': settings['border-color'],
          'box-shadow':
            _values(getInlineStyles({ 'box-shadow': settings['box-shadow'] }))[0],
          'border-width':
            _values(getInlineStyles({ 'border-width': settings['border-width'] }))[0],
          'border-radius':
            _values(getInlineStyles({ 'border-radius': settings['border-radius'] }))[0],
        }, getBackground(settings.background));

        return `<style type="text/css">.popup {${
        styleObjectToString(style)}}</style>`;
      },
      popupInsideStyle() {
        if (!this.currentPopup) {
          return [];
        }

        const settings = this.popupContainer.popupSettings;

        return {
          overflow: 'auto',
          'padding-top': `${settings['padding-top']}px`,
          'padding-right': `${settings['padding-right']}px`,
          'padding-bottom': `${settings['padding-bottom']}px`,
          'padding-left': `${settings['padding-left']}px`,
        };
      },
    },
    methods: {
      ...mapActions([
        'closePopup',
      ]),
    },
  });
</script>
<style type="text/css">
  .popup_inside {
    overflow-y: scroll;
  }

  .popup_inside .b-container__items {
    margin-left: 0;
    margin-right: 0;
  }
</style>
