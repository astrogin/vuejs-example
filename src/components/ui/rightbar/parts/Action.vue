<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Action type</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.action.type">
            <el-option label="none" value="none"/>
            <el-option label="scroll to section" value="scroll"/>
            <el-option label="open url" value="open-url"/>
            <el-option label="open popup" value="popup"/>
            <el-option label="close current popup" value="close_popup"/>
            <el-option label="image popup" value="image-popup"/>
            <el-option label="youtube popup" value="youtube-popup"/>
            <el-option label="iframe popup" value="iframe-popup"/>
            <el-option label="hide sections" value="hide-section"/>
            <el-option label="call javascript code" value="call-js-code"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div
      v-if="object.action.type == 'scroll'"
      class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-4">
          <h3 class="settings__section__title">Section</h3>
        </div>
        <div class="col-xs-8 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.action['scroll'].section">
            <el-option
              v-for="(section, index) in sections"
              :value="section.id"
              :key="index">
              {{section.settings.name ? section.settings.name : section.id}}
            </el-option>
          </select-with-tooltip>
        </div>
      </div>
      <div class="row">
        <div class="col-xs-7">
          <h3 class="settings__section__title">Top position</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model="object.action['scroll'].position"
            unit="PX"
            class="input-width-border" />
        </div>
      </div>
      <div class=" mt10 mb10">
        <p class="library__description">
          NOTE: The above value could be very useful i.e. for sticky top
          menu when you don't want that the scrolled sections be underneath
          the menu. So by adding here a value of the same height of the menu,
          sections are scrolled to the bottom of it instead of going to the top.
        </p>
      </div>
    </div>
    <div
      v-if="object.action.type == 'open-url'"
      class="modal-sidebar__settings-item">
      <div class="row style-row">
        <div class="col-xs-12">
          <h3 class="settings__section__title">Url</h3>
        </div>
      </div>
      <div class="row style-row">
        <div class="col-xs-12 d-flex align-items-center">
          <input
            v-model="object.action['open-url'].url"
            type="text"
            class="modal-sidebar__settings-input w100p">
        </div>
      </div>
      <div class="row d-flex align-items-center">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Open Url In</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end p0">
          <select-with-tooltip v-model="object.action['open-url'].target">
            <el-option label="same window" value="_self"/>
            <el-option label="new window" value="_blank"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div
      v-if="object.action.type == 'popup'"
      class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-4">
          <h3 class="settings__section__title">Popup</h3>
        </div>
        <div class="col-xs-8 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.action['popup'].popup">
            <el-option
              v-for="popup in popups"
              :value="popup.id"
              :key="popup.id"
              :label="popup.popupSettings.name"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="object.action.type == 'image-popup'">
      <div v-if="object.action['image-popup']">
        <div class="choose-image">
          <div class="row d-flex">
            <div class="col-xs-12 d-flex just-content-end align-items-center">
              <i class="icon-update" @click="uploadImageTrigger()"/>
              <i class="icon-close" @click="removeImage()"/>
            </div>
          </div>
          <div class="row">
            <div class="col">
              <img :src="object.action['image-popup']">
            </div>
          </div>
        </div>
      </div>
      <div v-else class="row">
        <div class="col-xs-12">
          <div class="bnt-upload w100p" @click="uploadImageTrigger()">
            <i class="bnt-upload__icon" />
            <span>Add image</span>
          </div>
        </div>
      </div>
    </div>
    <div v-if="object.action.type == 'youtube-popup'">
      <div class="modal-sidebar__settings-item">
        <div class="row style-row">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object.action['youtube-popup']['url']"
              type="text"
              class="modal-sidebar__settings-input w100p"
              placeholder="Youtube url..">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row style-row">
          <div class="col-xs-7">
            <h3 class="settings__section__title">Show controls</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object.action['youtube-popup']['show-controls']"
                class="input-yes"
                type="checkbox">
              <span />
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row style-row">
          <div class="col-xs-7">
            <h3 class="settings__section__title">Show video title</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object.action['youtube-popup']['show-title']"
                class="input-yes"
                type="checkbox">
              <span />
            </label>
          </div>
        </div>
      </div>
    </div>
    <div
      v-else-if="object.action.type == 'iframe-popup'"
      class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-12 d-flex align-items-center">
          <input
            v-model="object.action['iframe-popup']['url']"
            type="text"
            class="modal-sidebar__settings-input w100p"
            placeholder="Url...">
        </div>
      </div>
      <div class="row">
        <div class="col-xs-12">
          <div class=" mt10 mb10">
            <p class="library__description">
              NOTE: Since iGloo uses the SSL protocol
              (the url starts with https://) and non-SSL urls can't be used on
              SSL pages, if you enter a non-SSL url it won't be shown in the
              preview, but it works when the page is published.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div
      v-else-if="object.action.type == 'hide-section'"
      class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-4">
          <h3 class="settings__section__title">Section</h3>
        </div>
        <div class="col-xs-8 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.action['hide-section'].section">
            <el-option
              v-for="section in sections"
              :key="section.id"
              :value="section.id"
              :label="section.settings.name ?
              section.settings.name : section.id"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div
      v-else-if="object.action.type == 'call-js-code'"
      class="modal-sidebar__settings-item">
      <div class="row style-row">
        <div class="col-xs-12">
          <h3 class="settings__section__title">Javascript code</h3>
        </div>
      </div>
      <div class="row style-row">
        <div class="col-xs-12 d-flex align-items-center">
          <el-input
            v-model="object.action['call-js-code'].code"
            :rows="12"
            resize="vertical"
            type="textarea"
            class="w100p"
            style="height:200px"
            placeholder="Js Code..." />
        </div>
      </div>
    </div>
  </div>
</template>


<script>
  import uploadImage from 'components/modals/UploadImage';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        actionType: '',
      };
    },
    computed: {
      sections() {
        return this.$store.state.grid.containers;
      },
      popups() {
        return this.$store.getters.nPopups;
      },
    },
    methods: {
      uploadImageTrigger() {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: 'image-popup',
          object: this.object.action,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeImage() {
        this.object.action['image-popup'] = '';
      },
    },
  };
</script>
