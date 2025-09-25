<template>
  <div>
    <div v-if="sidebarState.open && (sidebarState.section == 'popups'
    || sidebarState.section == 'settings')">
      <div class="rb-right-open-section">
        <div class="rb_btn el rb_btn-active">
          <img src="~assets/img/icon-menu/settings-default.svg">
        </div>
      </div>
    </div>
    <div v-if="sidebarState.open && sidebarState.section != 'element'
           && sidebarState.section != 'library'
           && sidebarState.section != 'settings'
         && sidebarState.section != 'popups'"
         class="rb-right-open-section">

      <div v-show="isToolEnable('container')"
           :class="{'rb_btn-active': selectedItem == 'Container'}"
           class="rb_btn el"
           @click="openSidebarTool('container')">
        <img src="~assets/img/icon-menu/container-default.svg">
      </div>

      <div v-show="isToolEnable('items')"
           :class="{'rb_btn-active': selectedItem == 'Items'}"
           class="rb_btn el"
           @click="openSidebarTool('items')">
        <img src="~assets/images/rightbar-items.svg">
      </div>

      <div v-show="isToolEnable('timer')"
           :class="{'rb_btn-active': selectedItem == 'Timer'}"
           class="rb_btn el"
           @click="openSidebarTool('timer')">
        <img src="~assets/img/icon-menu/rightbar-timer.svg">
      </div>

      <div v-show="isToolEnable('themes')"
           :class="{'rb_btn-active': selectedItem == 'Themes'}"
           class="rb_btn el"
           @click="openSidebarTool('themes')">
        <img src="~assets/images/icontext.svg">
      </div>

      <div v-show="isToolEnable('action')"
           :class="{'rb_btn-active': selectedItem == 'Action'}"
           class="rb_btn el"
           @click="openSidebarTool('action')">
        <img src="~assets/img/icon-menu/action-default.svg">
      </div>

      <div v-show="isToolEnable('text')"
           :class="{'rb_btn-active': selectedItem == 'Text'}"
           class="rb_btn el"
           @click="openSidebarTool('text')">
        <img src="~assets/icons/rightbar-text.svg">
      </div>

      <div v-show="isToolEnable('menuItems')"
           :class="{'rb_btn-active': selectedItem === 'Menuitems'}"
           class="rb_btn el"
           @click="openSidebarTool('menuItems')">
        <img src="~assets/img/icon-menu/menu-items-default.svg">
      </div>

      <div v-show="isToolEnable('subnavigation')"
           :class="{'rb_btn-active': selectedItem === 'Subnavigation'}"
           class="rb_btn el"
           @click="openSidebarTool('subnavigation')">
        <img src="~assets/img/icon-menu/subnavigation-default.svg">
      </div>

      <div v-show="isToolEnable('navigation')"
           :class="{'rb_btn-active': selectedItem === 'Navigation'}"
           class="rb_btn el"
           @click="openSidebarTool('navigation')">
        <img src="~assets/img/icon-menu/navigation-default.svg">
      </div>

      <div v-show="isToolEnable('shape')"
           :class="{'rb_btn-active': selectedItem == 'Shape'}"
           class="rb_btn el"
           @click="openSidebarTool('shape')">
        <img src="~assets/img/icon-menu/shape-default.svg">
      </div>

      <div v-show="isToolEnable('animation')"
           :class="{'rb_btn-active': selectedItem == 'Animation'}"
           class="rb_btn el"
           @click="openSidebarTool('animation')">
        <img src="~assets/img/icon-menu/animation-default.svg">
      </div>

      <div v-show="isToolEnable('style')"
           :class="{'rb_btn-active': selectedItem == 'Style'}"
           class="rb_btn el"
           @click="openSidebarTool('style')">
        <img src="~assets/img/icon-menu/settings-default.svg">
      </div>

      <div v-show="isToolEnable('image')"
           :class="{'rb_btn-active': selectedItem == 'Image'}"
           class="rb_btn el"
           @click="openSidebarTool('image')">
        <img src="~assets/icons/rightbar-image.svg">
      </div>
    </div>
    <div
      v-show="!isStatic && toolsElement.open && !sidebarState.open"
      class="rb_right">
      <div class="menu-tool-object">
        <div class="vb-content">
          <tooltip title="Save as template">
            <div
              v-show="isToolEnable('save-as-template')"
              class="rb_btn el"
              @click="openSaveSectionModal">
              <img src="~assets/icons/save_as_template.svg">
            </div>
          </tooltip>

          <tooltip title="Image">
            <div
              v-show="isToolEnable('image')"
              class="rb_btn el"
              @click="openSidebarTool('image')">
              <img src="~assets/icons/rightbar-image.svg">
            </div>
          </tooltip>

          <tooltip title="General settings">
            <div
              v-show="isToolEnable('style')"
              class="rb_btn el"
              @click="openSidebarTool('style')">
              <img src="~assets/icons/rightbar-settings.svg">
            </div>
          </tooltip>

          <tooltip title="Animation">
            <div
              v-show="isToolEnable('animation')"
              class="rb_btn el"
              @click="openSidebarTool('animation')">
              <img src="~assets/icons/rightbar-animations.svg">
            </div>
          </tooltip>

          <tooltip title="Shape">
            <div
              v-show="isToolEnable('shape')"
              class="rb_btn el"
              @click="openSidebarTool('shape')">
              <img src="~assets/icons/rightbar-shape.svg">
            </div>
          </tooltip>

          <tooltip title="Navigation">
            <div v-show="isToolEnable('navigation')"
                 :class="{'rb_btn-active': selectedItem === 'Navigation'}"
                 class="rb_btn el"
                 @click="openSidebarTool('navigation')">
              <img src="~assets/img/icon-menu/navigation-default.svg">
            </div>
          </tooltip>

          <tooltip title="Subnavigation">
            <div v-show="isToolEnable('subnavigation')"
                 :class="{'rb_btn-active': selectedItem === 'Subnavigation'}"
                 class="rb_btn el"
                 @click="openSidebarTool('subnavigation')">
              <img src="~assets/img/icon-menu/subnavigation-default.svg">
            </div>
          </tooltip>

          <tooltip title="Items">
            <div v-show="isToolEnable('menuItems')"
                 :class="{'rb_btn-active': selectedItem === 'Menuitems'}"
                 class="rb_btn el"
                 @click="openSidebarTool('menuItems')">
              <img src="~assets/img/icon-menu/menu-items-default.svg">
            </div>
          </tooltip>

          <tooltip title="Text style">
            <div
              v-show="isToolEnable('text')"
              class="rb_btn el"
              @click="openSidebarTool('text')">
              <img src="~assets/icons/rightbar-text.svg">
            </div>
          </tooltip>

          <tooltip title="Actions">
            <div
              v-show="isToolEnable('action')"
              class="rb_btn el"
              @click="openSidebarTool('action')">
              <img src="~assets/icons/rightbar-action.svg">
            </div>
          </tooltip>

          <tooltip title="Themes">
            <div
              v-show="isToolEnable('themes')"
              class="rb_btn el"
              @click="openSidebarTool('themes')">
              <img src="~assets/images/icontext.svg">
            </div>
          </tooltip>

          <tooltip title="Timer settings">
            <div
              v-show="isToolEnable('timer')"
              class="rb_btn el"
              @click="openSidebarTool('timer')">
              <img src="~assets/img/icon-menu/rightbar-timer.svg">
            </div>
          </tooltip>

          <tooltip title="Items">
            <div
              v-show="isToolEnable('items')"
              class="rb_btn el"
              @click="openSidebarTool('items')">
              <img src="~assets/images/rightbar-items.svg">
            </div>
          </tooltip>

          <tooltip title="Container">
            <div
              v-show="isToolEnable('container')"
              class="rb_btn el"
              @click="openSidebarTool('container')">
              <img src="~assets/icons/rightbar-container.svg">
            </div>
          </tooltip>

          <tooltip title="Duplicate">
            <div
              v-show="isToolEnable('copy')"
              class="rb_btn el rb_btn-system"
              @click="copy()">
              <img src="~assets/icons/rightbar-copy.svg">
            </div>
          </tooltip>

          <tooltip title="Delete">
            <div
              v-show="isToolEnable('remove')"
              class="rb_btn el rb_btn-system"
              @click="remove()">
              <img src="~assets/icons/rightbar-delete.svg">
            </div>
          </tooltip>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import {mapGetters, mapActions} from 'vuex';
  import {selectedSidebarTab} from 'mixins/uiHelpers';
  import _capitalize from 'lodash.capitalize';
  import saveSectionModal from 'components/modals/SaveSection';
  import tooltip from 'parts/Tooltip';

  export default {
    components: {
      tooltip,
    },
    mixins: [selectedSidebarTab],
    computed: {
      ...mapGetters([
        'toolsElement',
        'sidebarState',
        'popupState',
        'libraryState',
        'isStatic',
        'currentComponent',
        'currentRow',
        'currentColumn',
        'currentContainer',
      ]),
      object() {
        return this['current' + _capitalize(this.toolsElement.type)];
      },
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
      isToolEnable(toolName) {
        if (this.object === undefined ||
          this.object.settings.tools === undefined) {
            return false;
          }

        return this.object.settings.tools.indexOf(toolName) !== -1;
      },
      copy() {
        switch (this.toolsElement.type) {
        case 'component':
          this.copyComponent(this.toolsElement.object);
          break;

        case 'row':
          this.copyRow(this.toolsElement.object);
          break;

        case 'container':
          this.copyContainer(this.toolsElement.object);
          break;
        }
      },
      remove() {
        switch (this.toolsElement.type) {
        case 'component':
          this.removeComponent(this.toolsElement.object);
          break;

        case 'row':
          this.removeRow(this.toolsElement.object);
          break;

        case 'container':
          this.removeContainer(this.toolsElement.object);
          break;
        }

        this.toolsElement.open = false;
      },
      openSaveSectionModal() {
        this.$bus.$emit('switchModal', saveSectionModal);
      },
      openSidebarTool(tab) {
        this.openSidebar({section: this.toolsElement.object.name, tab: tab});
      },
    },
  };
</script>
