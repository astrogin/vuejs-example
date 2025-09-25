<template>
  <div class="modal-sidebar__settings-item">
    <div class="row d-flex align-items-center">
      <div class="col-xs-7 d-flex just-content-between">
        <select-with-tooltip v-model="object['background']['type']" single>
          <el-option label="None" value="none"/>
          <el-option label="Color" value="color"/>
          <el-option label="Gradient" value="gradient"/>
          <el-option v-if="!noImg" label="BG Image" value="image"/>
        </select-with-tooltip>
      </div>
      <div
        v-show="object['background']['type'] == 'image'"
        class="col-xs-5 d-flex just-content-end">
        <i
          class="icon-update"
          @click="uploadImageTrigger(object['background'])"/>
        <i
          class="icon-close"
          @click="removeImage()"/>
      </div>
      <div
        v-show="object['background']['type'] == 'gradient'"
        class="col-xs-5 d-flex just-content-end">
        <e-color-picker
          v-model="object['background']['gradient_color_first']"
          :selectors="simpleColorLib"
          no-buttons
          show-alpha
          @active-change="object['background']['gradient_color_first'] = $event"/>
        <e-color-picker
          v-model="object['background']['gradient_color_second']"
          :selectors="simpleColorLib"
          no-buttons
          show-alpha
          @active-change="object['background']['gradient_color_second'] = $event"/>
      </div>
      <div
        v-show="object['background']['type'] == 'color'"
        class="col-xs-5 d-flex just-content-end">
        <e-color-picker
          v-model="object['background']['color']"
          :selectors="simpleColorLib"
          no-buttons
          show-alpha
          @active-change="object['background']['color'] = $event"/>
      </div>
    </div>
    <div
      v-show="object['background']['type'] == 'gradient'"
      class="row d-flex">
      <div class="col-xs-5 d-flex align-items-center">
        <h3 class="settings__section__title">Direction</h3>
      </div>
      <div class="col-xs-7 d-flex align-items-center just-content-end">
        <select-with-tooltip
          v-model="object['background']['gradient_color_direction']">
          <el-option label="Horizontal" value="horizontal"/>
          <el-option label="Vertical" value="vertical"/>
          <el-option label="Radial" value="radial"/>
        </select-with-tooltip>
      </div>
    </div>
    <div
      v-show="object['background']['type'] == 'image'"
      class="row style-row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div v-if="object['background']['image'] == ''" class="box-input">
          <input class="search-img" placeholder="Search or paste URL">
        </div>
        <img
          v-if="object['background']['image'] != ''"
          :src="object['background']['image']"
          class="selected-bg-image">
      </div>
      <div
        v-if="object['background']['image'] == ''"
        class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div
          class="bnt-upload w100p"
          @click="uploadImageTrigger(object['background'])">
          <i class="bnt-upload__icon"/>
          <span>Add image</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import uploadImage from 'components/modals/UploadImage';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
      pageSettings: {
        type: null,
        default: false,
      },
      noImg: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      ...mapGetters([
        'simpleColorLib',
      ]),
    },
    methods: {
      uploadImageTrigger(object) {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: 'image',
          object: object,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeImage() {
        this.object.background.image = '';
      },
    },
  };
</script>
