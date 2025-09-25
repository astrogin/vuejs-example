<template>
  <div
    id="app-lvl-1"
    class="static">
    <div id="app-lvl-2">
      <div id="app-lvl-3">
        <div id="app">
          <div
            :style="pageSettings"
            :class="{'mh-100': pageSettings.force}"
            class="l-general">
            <layout/>
          </div>
        </div>
      </div>
    </div>

    <div v-show="currentPopup" id="page_wrapper-dc">
      <div id="page-dc">
        <div class="popup_wrapper">
          <popups/>
        </div>
      </div>
    </div>

    <!-- video/image/iframe modal -->
    <div v-if="modalType != 'none'" class="igloo-modal-tint" @click="hideModal">
      <div class="igloo-modal">
        <!-- Image -->
        <div v-if="modalType === 'img'" class="igloo-modal-image">
          <img :src="modalContent">
        </div>
        <!-- Youtube -->
        <div v-if="modalType === 'youtube'" class="igloo-modal-iframe">
          <iframe :src="modalContent" frameborder="0" allowfullscreen/>
        </div>
        <!-- Iframe -->
        <div v-if="modalType === 'iframe'" class="igloo-modal-iframe">
          <iframe v-check-iframe :src="modalContent" frameborder="0"/>
        </div>

        <div v-if="modalType === 'error'" class="igloo-modal-fallback">
          Sorry, but this site doesn't support to load with iframe
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import InitializeState from 'services/InitializeState';
  import {getInlineStyles} from 'utils/utils.js';
  import layout from 'components/grid/Layout';
  import modalManager from 'components/ModalManager';

  import popups from 'components/Popups';
  import {mapGetters, mapActions} from 'vuex';
  import {checkIframe} from 'utils/directives';
  import $ from 'jquery';

  export default {
    name: 'app',
    directives: {
      checkIframe,
    },
    components: {
      popups,
      layout,
      modalManager,
    },
    computed: {
      ...mapGetters([
        'currentPopup',
        'modalType',
        'modalContent',
      ]),
      pageSettings() {
        return getInlineStyles(this.$store.getters.pageStyle);
      },
    },
    created() {
      (new InitializeState(this)).handle();
    },
    beforeDestroy() {
      let vm = this;
      window.removeEventListener('resize', vm._resolveDevice);
    },
    mounted() {
      let vm = this;
      vm._resolveDevice();
      window.addEventListener('resize', vm._resolveDevice);
    },
    methods: {
      ...mapActions([
        'hideModal',
        'resolveDevice',
      ]),
      _resolveDevice() {
        let width = $(window).width();
        this.resolveDevice(width);
      },
    },
  };
</script>
