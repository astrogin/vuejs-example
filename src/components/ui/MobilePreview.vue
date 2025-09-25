<template>
  <div>
    <div class="mobile-preview-bar">
      <div class="select-viewport">
        <label
          class="control control-viewport"
          @click="setSelectedDevice('mobile')">
          <div
            :class="{'selected': mobile}"
            class="control__btn-checkbox control__btn-viewport-mobile" >
            <img src="~assets/img/mobile-default.svg" alt="">
          </div>
        </label>
        <label
          class="control control-viewport"
          @click="setSelectedDevice('tablet')">
          <div
            :class="{'selected': tablet}"
            class="control__btn-checkbox control__btn-viewport-tablet">
            <img src="~assets/img/table-default.svg" alt="">
          </div>
        </label>
        <label
          class="control control-viewport"
          @click="setSelectedDevice('desktop')">
          <div
            :class="{'selected': laptop}"
            class="control__btn-checkbox control__btn-viewport-desktop">
            <img src="~assets/img/desktop-default.svg" alt="">
          </div>
        </label>
      </div>
      <div class="dib resolution">
        <label>Resolution</label>
        <el-slider
          :min="320"
          :max="2000"
          v-model="resolutionSlider"
          :show-tooltip="false"
          class="slider-mobile__preview"
          @change="_changeResolution(resolutionSlider)"/>
        <div class="suffix">
          {{ resolutionSlider }} px
        </div>
      </div>
      <div class="dib preview_btn" @click="previewMode()">
        Preview in New Tab
      </div>
      <div class="dib preview_btn_x" @click="_closeMobilePreview()">
        <span class="icons8-delete-2 fa-lg"/>
      </div>
    </div>
    <div id="preview-window">
      <iframe
        v-if="url"
        :style="resolveStyle"
        :src="url"
        class="resolution__mode"/>
      <div v-else class="resolution__mode__error">
        Save page first!
      </div>
    </div>
  </div>
</template>

<script>
  import {mapGetters, mapActions} from 'vuex';
  import {DEFAULT_RESOLUTIONS} from 'config/responsive';
  import {buildPagePreviewUrl} from 'utils/utils';

  export default {
    components: {},
    props: {},
    data() {
      return {
        resolutionSlider: DEFAULT_RESOLUTIONS.desktop,
        deviceResolutions: DEFAULT_RESOLUTIONS,
      };
    },
    computed: {
      ...mapGetters([
        'resolution',
        'isResolutionMode',
        'selectedDevice',
      ]),
      mobile() {
        return this.resolution <= this.deviceResolutions.mobile;
      },
      tablet() {
        return this.resolution > this.deviceResolutions.mobile
          && this.resolution <= this.deviceResolutions.tablet;
      },
      laptop() {
        return this.resolution > this.deviceResolutions.tablet;
      },
      resolveStyle() {
        return {width: this.resolution + 'px'};
      },
      url() {
        return buildPagePreviewUrl();
      },
    },
    watch: {
      selectedDevice() {
        this.resolutionSlider = this.resolution;
      },
    },
    mounted() {
      this.resolutionSlider = this.deviceResolutions[this.selectedDevice];
      this._changeResolution(this.resolutionSlider);
    },
    methods: {
      ...mapActions([
        'setSelectedDevice',
        'updateResolution',
        'closeMobilePreview',
      ]),
      resolveAssetUrl(assetPath) {
        return '.' + process.env.PUBLIC_PATH + assetPath;
      },
      _changeResolution(value) {
        if (this.resolutionSlider !== value) {
          this.resolutionSlider = value;
        }
        this.updateResolution(value);
      },
      previewMode() {
        let url = process.env.PREVIEW_URL;
        if (typeof window.pageObject !== 'undefined') {
          url = url + window.pageObject.id;
          if (window.pageObject.code) {
            url += '?c=' + window.pageObject.code;
          }
          window.open(url);
        } else {
          this.$toastr('error', 'Save page first!');
        }
      },
      _closeMobilePreview() {
        this.closeMobilePreview();
      },
    },
  };
</script>
