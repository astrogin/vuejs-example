<template>
  <div>
    <device-switcher/>
    <div v-if="object && deviceSettings" class="section-slideshow">
      <el-collapse>
        <el-collapse-item title="Style" name="1">
          <part-radius :object="deviceSettings.settings.style"/>
          <part-border :object="deviceSettings.settings.style"/>
          <part-section-shadow :object="deviceSettings.settings.style"/>
        </el-collapse-item>
      </el-collapse>
      <el-collapse class="w100p">
        <el-collapse-item title="Play settings" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Autoplay</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <label class="checkbox-label">
                  <input
                    v-model="deviceSettings.settings.settings['autoplay']"
                    class="input-yes"
                    type="checkbox"
                    value="yes">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Autoplay pause</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="deviceSettings.settings.settings['autoplay-pause']"
                  unit="sec."
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Stop on hover</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <label class="checkbox-label">
                  <input
                    v-model="deviceSettings.settings.settings['stop-on-hover']"
                    class="input-yes"
                    type="checkbox"
                    value="yes">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-6 d-flex align-items-center">
                <h3 class="settings__section__title">Transistion</h3>
              </div>
              <div class="col-xs-6 d-flex align-items-center just-content-end">
                <select-with-tooltip v-model="deviceSettings.settings.settings['transition']">
                  <el-option value="bounce" label="Bounce"/>
                  <el-option value="fadeIn" label="Fade"/>
                  <el-option value="flipInX" label="Flip"/>
                  <el-option value="slideInUp" label="Slide"/>
                  <el-option value="zoomIn" label="Zoom"/>
                </select-with-tooltip>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-collapse class="w100p">
        <el-collapse-item title="Bullets" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Show bullets</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <label class="checkbox-label">
                  <input
                    v-model="deviceSettings.settings.settings['show-bullets']"
                    class="input-yes"
                    type="checkbox"
                    value="yes">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets position</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="bulletsStyle['top']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-12 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets type</h3>
              </div>
              <div class="col-xs-12 d-flex align-items-center just-content-end">
                <select-with-tooltip v-model="bulletsStyle['border-radius']">
                  <el-option value="50" label="Circle"/>
                  <el-option value="0" label="Square"/>
                </select-with-tooltip>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets size</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="bulletsStyle['size']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets distance</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="bulletsStyle['distance']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <tabs-component first="ON" second="OFF"/>
          <div v-if="!isFirstTab">
            <div class="modal-sidebar__settings-item
            modal-sidebar__settings-item_color">
              <div class="row d-flex">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Color</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center just-content-end">
                  <e-color-picker
                    v-model="bulletsStyle.off['color']"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.off['color']
                    = $event"/>
                </div>
              </div>
            </div>
            <div class="modal-sidebar__settings-item
            modal-sidebar__settings-item_border">
              <div class="row d-flex align-items-center">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Border</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center just-content-end">
                  <input-number-changer
                    v-model.number="bulletsStyle.off['border-width']"
                    unit="PX"
                    class="input-width-border"/>
                  <e-color-picker
                    v-model="bulletsStyle.off['border-color']"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.off['border-color'] = $event"/>
                </div>
              </div>
            </div>
          </div>
          <div v-else>
            <div class="modal-sidebar__settings-item
            modal-sidebar__settings-item_color">
              <div class="row d-flex">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Color</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center just-content-end">
                  <e-color-picker
                    v-model="bulletsStyle.on['color']"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.on['color'] = $event"/>
                </div>
              </div>
            </div>
            <div class="modal-sidebar__settings-item
            modal-sidebar__settings-item_border">
              <div class="row d-flex align-items-center">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Border</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center just-content-end">
                  <input-number-changer
                    v-model.number="bulletsStyle.on['border-width']"
                    unit="PX"
                    class="input-width-border"/>
                  <e-color-picker
                    v-model="bulletsStyle.on['border-color']"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.on['border-color'] = $event"/>
                </div>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>

      <div class="ml20 mr20 mt20">
        <button class="library__add-library" @click="start">Start play</button>
      </div>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import { mapGetters } from 'vuex';
  import partRadius from 'parts/Radius';
  import partBorder from 'parts/Border';
  import partSectionShadow from 'parts/BoxShadow';
  import responsiveness from 'mixins/responsiveness';
  import tabMixins from 'mixins/tabs';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      partRadius,
      partBorder,
      partSectionShadow,
      selectWithTooltip,
    },
    mixins: [responsiveness, tabMixins],
    data() {
      return {
        isPlay: false,
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
      images() {
        return this.object.settings.settings.items;
      },
      bulletsStyle() {
        return this.deviceSettings.settings.style.bullets;
      },
    },
    methods: {
      setTextAlign(value) {
        this.deviceSettings.settings['text-align'] = value;
      },
      start() {
        window.$(`#carousel${this.object.id}`).slick('slickPlay');
      },
      // stop() {
      //   window.$(`#carousel${this.object.id}`).slick('slickPause');
      // },
    },
  };
</script>
