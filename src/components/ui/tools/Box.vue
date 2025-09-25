<template>
  <div v-show="!sidebarState.open" id="rb_right-main">
    <div v-bar class="rb_btns">
      <tooltip title="Add new element">
        <div
          class="rb_btn el rb_btn-add"
          @click="openSidebar({section: 'element', tab: 'style'})">
          <img src="~assets/img/add-icon.svg">
        </div>
      </tooltip>
      <div class="menu-box-select">
        <tooltip title="Libraries panel">
          <div
            class="rb_btn el"
            @click="openDropDown('openLibrary')">
            <img src="~assets/img/libraries-icon.svg">
          </div>
        </tooltip>
        <div
          v-clickoutside="closeDropDown"
          v-if="currentDropDown == 'openLibrary'"
          class="select-library">
          <div class="tool-library d-flex">
            <div
              class="control__btn-library-text"
              @click="openSidebar({
                section: 'library',
                tab: 'text',
                library: true})">
              <img src="~assets/img/text-library-default.svg">
              <span>Text style</span>
            </div>
            <div
              class="control__btn-library-text"
              @click="openSidebar({
                section: 'library',
                tab: 'color',
                library: true})">
              <img src="~assets/img/libraries-default.svg">
              <span>Palette</span>
            </div>
          </div>
        </div>
      </div>
      <tooltip title="General settings">
        <div
          class="rb_btn el"
          @click="openSidebar({section: 'settings', tab: 'style'})">
          <img src="~assets/icons/rightbar-settings.svg">
        </div>
      </tooltip>
      <div class="menu-box-select">
        <tooltip title="Guides &amp; Frames">
          <div
            class="rb_btn el"
            @click="openDropDown('openGrid')">
            <img src="~assets/img/grid-icon.svg">
          </div>
        </tooltip>
        <div
          v-clickoutside="closeDropDown"
          v-if="currentDropDown == 'openGrid'"
          class="select-grid"
          @click="openDropDown('openGrid')">
          <label class="control control-grid">
            <input :checked="rulersState" type="checkbox" @click="toggleGuides">
            <div class="control__btn-checkbox control__btn-grid">
              <b>G</b>Guides
            </div>
          </label>
          <label class="control control-grid">
            <input
              :checked="guides == 'container'"
              type="checkbox"
              @click="guides = 'container'">
            <div class="control__btn-checkbox control__btn-grid">
              <b>S</b>Sections
            </div>
          </label>
          <label class="control control-grid">
            <input
              :checked="guides == 'row'"
              type="checkbox"
              @click="guides = 'row'">
            <div class="control__btn-checkbox control__btn-grid">
              <b>R</b>Rows
            </div>
          </label>
          <label class="control control-grid">
            <input
              :checked="guides == 'column'"
              type="checkbox"
              @click="guides = 'column'">
            <div class="control__btn-checkbox control__btn-grid">
              <b>C</b>Columns
            </div>
          </label>
          <label class="control control-grid">
            <input
              :checked="guides == 'component'"
              type="checkbox"
              @click="guides = 'component'">
            <div class="control__btn-checkbox control__btn-grid">
              <b>E</b>Elements
            </div>
          </label>
        </div>
      </div>
      <mobile-preview-tool
        :current-drop-down="currentDropDown"
        @toggle-tool="openDropDown('openViewport')"
        @clickout="closeDropDown"/>
      <tooltip title="Exit">
        <div class="rb_btn el rb_btn-exit" @click="exit()">
          <img src="~assets/img/exit-icon.svg" style="margin-left: 4px">
        </div>
      </tooltip>
      <div class="vb-content" />
    </div>
  </div>
</template>
<script>
  import {mapGetters, mapActions} from 'vuex';
  import MobilePreviewTool from './MobilePreviewTool';
  import exitModal from 'components/modals/Exit';
  import Clickoutside from 'element-ui/src/utils/clickoutside';
  import Tooltip from 'parts/Tooltip';

  export default {
    directives: {
      Clickoutside,
    },
    components: {
      Tooltip,
      MobilePreviewTool,
    },
    data() {
      return {
        currentDropDown: '',
        canClose: false,
      };
    },
    computed: {
      ...mapGetters([
        'sidebarState',
        'toolsElement',
        'rulersState',
        'guidesState',
      ]),
      guides: {
        get() {
          return this.guidesState;
        },
        set(object) {
          this.updateGuides(object);
        },
      },
    },
    methods: {
      ...mapActions([
        'openSidebar',
        'updateGuides',
        'toggleGuides',
      ]),
      exit() {
        if (window.hasUnsavedChanges) {
          this.$bus.$emit('switchModal', exitModal);
        } else {
          window.location = localStorage.getItem('exitUrl');
        }
      },
      closeDropDown() {
        if (this.canClose) {
          this.currentDropDown = '';
          this.canClose = false;
        }
      },
      openDropDown(name) {
        this.currentDropDown = name;
        setTimeout(() => {
          this.canClose = true;
        }, 100);
      },
    },
  };
</script>
