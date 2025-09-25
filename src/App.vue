<template>
  <div
    id="app-lvl-1"
    :class="[{static: isStatic, editMode: !isStatic}, guidesClass]">
    <div id="app-lvl-2">
      <div id="app-lvl-3">
        <div v-show="!isLoader && !isResolutionMode" id="app">
          <div class="m-o-hide">
            <i class="material-icons">menu</i>
          </div>
          <div
            :style="pageSettings"
            :class="{'l-general-force': pageSettings.force}"
            class="l-general">
            <div
              id="editor-area"
              :class="{'resolution__mode': isResolutionMode}"
              :style="resolveStyle"
              class="container-fluid">
              <layout />
            </div>
          </div>
          <div v-if="sidebarState.open" class="rightbar_close" @click="sidebarMissclick"/>
          <rightbar-menu />
          <menu-tool />
          <menu-library v-if="sidebarState.section == 'library'"/>
          <modal-manager />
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


    <div v-show="isLoader">
      <div class="loading_overlay">
        <div id="loader"/>
        <div class="loader-section section-left"/>
        <div class="loader-section section-right"/>
        <div v-if="!isStatic" class="loading_box">
          <img
            id="lim"
            class="hide-in-static-mode"
            src="~assets/img/logo.png">
          <div class="loading_text1 hide-in-static-mode">
            LOADING FUNNEL
          </div>
          <div class="loading_text2">
            ONE MOMENT DUDE
          </div>
        </div>
      </div>
    </div>

    <mobile-preview v-if="isResolutionMode"/>
    <!-- Fonts preview -->
    <link
      v-if="lazyFonts"
      :href="'https://fonts.googleapis.com/css?family=' + lazyFonts"
      rel="stylesheet"
      lazyload>
  </div>
</template>

<script>
  import InitializeState from 'services/InitializeState';
  import {getInlineStyles} from 'utils/utils.js';
  import layout from 'components/grid/Layout';
  import modalManager from 'components/ModalManager';

  import rightbarMenu from 'components/ui/rightbar/Menu';
  import menuTool from 'components/ui/rightbar/MenuToolObject';
  import menuLibrary from 'components/ui/rightbar/MenuLibrary';
  import mobilePreview from 'components/ui/MobilePreview';

  import popups from 'components/Popups';
  import {mapGetters, mapActions} from 'vuex';
  import {checkIframe} from 'utils/directives';
  import {COMMON_DATA} from 'config/common-data.js';

  export default {
    name: 'app',
    directives: {
      checkIframe,
    },
    components: {
      popups,
      layout,
      modalManager,
      mobilePreview,
      rightbarMenu,
      menuTool,
      menuLibrary,
    },
    data() {
      return {
        isLoader: true,
        lazyFonts: null,
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
        'resolution',
        'isResolutionMode',
        'sidebarState',
        'guidesClass',
        'currentPopup',
        'modalType',
        'modalContent',
        'selectedDevice',
        'pageStyle',
      ]),
      pageSettings() {
        return getInlineStyles(this.pageStyle);
      },
      resolveStyle() {
        if (
          (this.isResolutionMode ||
          this.selectedDevice !== 'desktop') &&
          !this.isStatic
        ) {
          return {
            boxShadow: 'black 0px 0px 0px 100vw',
            maxWidth: this.resolution + 'px',
          };
        }

        return {maxWidth: 'calc(100% - 90px)'};
      },
    },
    created() {
      (new InitializeState(this)).handle();

      const fonts = COMMON_DATA['font-families'];
      let r = '';
      fonts.forEach((element) => {
        const fontName = element.value.split(' ').join('+');
        r += fontName + ':400|';
      });
      this.lazyFonts = r;
    },
    methods: {
      ...mapActions([
        'hideModal',
        'toggleSidebar',
      ]),
      sidebarMissclick() {
        if (this.sidebarState.open) {
          this.toggleSidebar({});
        }
      },
    },
  };
</script>
