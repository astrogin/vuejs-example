<template>
  <div>
    <div v-if="object">
      <div class="ml-20 mr-20">
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-12 d-flex align-items-center">
              <input
                v-model="object.settings.name"
                placeholder="Section name"
                class="modal-sidebar__settings-input">
            </div>
          </div>
        </div>
        <visibility :object="object"/>
      </div>
      <el-collapse>
        <el-collapse-item title="Size" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-8 d-flex align-items-center">
                <h3 class="settings__section__title">Top padding</h3>
              </div>
              <div class="col-xs-4 d-flex just-content-end">
                <input-number-changer
                  v-model.number="object.settings['padding-top']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <transition name="el-zoom-in-top">
            <div
              v-if="object.settings.type === 'full'"
              class="modal-sidebar__settings-item modal-sidebar__settings-text">
              <div :class="{'acitve-coefficient':
                   object.settings.proportionsPadding!==false}"
                   class="text-size"
                   @click="setProportions"/>
              <div class="row mb-20">
                <div class="col-xs-8 d-flex align-items-center">
                  <h3 class="settings__section__title">Left padding</h3>
                </div>
                <div class="col-xs-4 d-flex align-items-center
                 just-content-end">
                  <input-number-changer
                    v-model.number="object.settings['padding-left']"
                    unit="PX"
                    class="input-width-border"/>
                </div>
              </div>
              <div class="row">
                <div class="col-xs-8 d-flex align-items-center">
                  <h3 class="settings__section__title">Right padding</h3>
                </div>
                <div class="col-xs-4 d-flex align-items-center
                 just-content-end">
                  <input-number-changer
                    v-model.number="object.settings['padding-right']"
                    unit="PX"
                    class="input-width-border"/>
                </div>
              </div>
            </div>
          </transition>
        </el-collapse-item>
      </el-collapse>
      <part-style :object="object.settings"/>
      <sticky-settings :object="object.settings"/>
      <el-collapse>
        <el-collapse-item title="Slideshow" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-10 d-flex align-items-center">
                <h3 class="settings__section__title">Section as slideshow</h3>
              </div>
              <div :class="[
                'col-xs-2',
                'd-flex',
                'align-items-center',
                'just-content-end',
                'pl-0'
              ]">
                <label class="checkbox-label">
                  <input
                    v-model="slideshow.enable"
                    class="input-yes"
                    type="checkbox">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-10 d-flex align-items-center">
                <h3 class="settings__section__title">Autoplay</h3>
              </div>
              <div :class="[
                'col-xs-2',
                'd-flex',
                'align-items-center',
                'just-content-end',
                'pl-0'
              ]">
                <label class="checkbox-label">
                  <input
                    v-model="slideshow.autoplay"
                    class="input-yes"
                    type="checkbox">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-8 d-flex align-items-center">
                <h3 class="settings__section__title">Autoplay pause</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="slideshow['autoplay-pause']"
                  unit="sec."
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-10 d-flex align-items-center">
                <h3 class="settings__section__title">Stop on hover</h3>
              </div>
              <div :class="[
                'col-xs-2',
                'd-flex',
                'align-items-center',
                'just-content-end',
                'pl-0'
              ]">
                <label class="checkbox-label">
                  <input
                    v-model="slideshow['stop-on-hover']"
                    class="input-yes"
                    type="checkbox">
                  <span/>
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-5 d-flex align-items-center">
                <h3 class="settings__section__title">Transition</h3>
              </div>
              <div class="col-xs-7 d-flex align-items-center just-content-end">
                <select-with-tooltip v-model="slideshow.transition">
                  <el-option value="bounce" label="Bounce"/>
                  <el-option value="fadeIn" label="Fade"/>
                  <el-option value="flipInX" label="Flip"/>
                  <el-option value="slideInUp" label="Slide"/>
                  <el-option value="zoomIn" label="Zoom"/>
                </select-with-tooltip>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-10 d-flex align-items-center">
                <h3 class="settings__section__title">Show bullets</h3>
              </div>
              <div :class="[
                'col-xs-2',
                'd-flex',
                'align-items-center',
                'just-content-end',
                'pl-0'
              ]">
                <label class="checkbox-label">
                  <input
                    v-model="slideshow['show-bullets']"
                    class="input-yes"
                    type="checkbox">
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
              <div class="col-xs-6 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets type</h3>
              </div>
              <div class="col-xs-6 d-flex align-items-center just-content-end">
                <select-with-tooltip v-model="bulletsStyle['border-radius']">
                  <el-option label="Circle" value="50"/>
                  <el-option label="Square" value="0"/>
                </select-with-tooltip>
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
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-8 d-flex align-items-center">
                <h3 class="settings__section__title">Bullets size</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="bulletsStyle.size"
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
                <div class="col-xs-5 d-flex align-items-center
                 just-content-end">
                  <e-color-picker
                    v-model="bulletsStyle.off.color"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.off.color = $event"/>
                </div>
              </div>
            </div>
            <div class="modal-sidebar__settings-item
              modal-sidebar__settings-item_border">
              <div class="row d-flex align-items-center">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Border</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center
                 just-content-end">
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
                <div class="col-xs-5 d-flex align-items-center
                 just-content-end">
                  <e-color-picker
                    v-model="bulletsStyle.on.color"
                    :selectors="simpleColorLib"
                    no-buttons
                    show-alpha
                    @active-change="bulletsStyle.on.color = $event"/>
                </div>
              </div>
            </div>
            <div class="modal-sidebar__settings-item
              modal-sidebar__settings-item_border">
              <div class="row d-flex align-items-center">
                <div class="col-xs-7 d-flex align-items-center">
                  <h3 class="settings__section__title">Border</h3>
                </div>
                <div class="col-xs-5 d-flex align-items-center
                 just-content-end">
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
          <div :class="[
            'modal-sidebar__settings-item',
            'modal-sidebar__settings-item_owl',
            'd-flex',
            'align-items-center',
            'just-content-center',
          ]">
            <div class="row">
              <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 d-flex">
                <span :style="{
                        'width': bulletsStyle['size'] + 'px',
                        'height': bulletsStyle['size'] + 'px',
                        'background': bulletsStyle.on['color'],
                        'borderWidth': bulletsStyle.on['border-width'] + 'px',
                        'borderColor': bulletsStyle.on['border-color'],
                        'borderRadius': bulletsStyle['border-radius'] + 'px',
                        'marginRight': bulletsStyle['distance'] + 'px'
                      }"
                      class="owl-dot"/>
                <span :style="{
                        'width': bulletsStyle['size'] + 'px',
                        'height': bulletsStyle['size'] + 'px',
                        'background': bulletsStyle.off['color'],
                        'borderWidth': bulletsStyle.off['border-width'] + 'px',
                        'borderColor': bulletsStyle.off['border-color'],
                        'borderRadius': bulletsStyle['border-radius'] + 'px',
                        'marginRight': bulletsStyle['distance'] + 'px'
                      }"
                      class="owl-dot"/>
                <span :style="{
                        'width': bulletsStyle['size'] + 'px',
                        'height': bulletsStyle['size'] + 'px',
                        'background': bulletsStyle.off['color'],
                        'borderWidth': bulletsStyle.off['border-width'] + 'px',
                        'borderColor': bulletsStyle.off['border-color'],
                        'borderRadius': bulletsStyle['border-radius'] + 'px',
                        'marginRight': bulletsStyle['distance'] + 'px'
                      }"
                      class="owl-dot"/>
              </div>
            </div>
          </div>
          <div v-if="slideshow.enable" class="ml20 mr20 mt20">
            <button class="library__add-library" @click="start">
              Start play
            </button>
            <button class="library__add-library" @click="stop">
              Stop play
            </button>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import stickySettings from 'parts/Sticky';
  import partStyle from 'parts/Style';
  import visibility from 'parts/Visibility';
  import tabMixins from 'mixins/tabs';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      stickySettings,
      partStyle,
      visibility,
      selectWithTooltip,
    },
    mixins: [tabMixins],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentContainer;
      },
      slideshow() {
        return this.object.settings.slideshow;
      },
      bulletsStyle() {
        return this.slideshow.bullets;
      },
      proportions() {
        return (this.object !== undefined) ? {
          left: this.object.settings['padding-left'],
          right: this.object.settings['padding-right'],
        } : null;
      },
    },
    watch: {
      'proportions': function(val, oldVal) {
        if (this.object !== undefined
          && this.object.settings.proportionsPadding !== false) {
            if (oldVal.left !== val.left) {
              this.object.settings['padding-right'] =
                Math.max(val.left +
                this.object.settings.proportionsPadding, 0);
            } else if (oldVal.right !== val.right) {
              this.object.settings['padding-left'] =
                Math.max(val.right -
                this.object.settings.proportionsPadding, 0);
            }
          }
      },
    },
    methods: {
      setProportions() {
        const settings = this.object.settings;
        const k = settings['padding-right'] - settings['padding-left'];
        settings.proportionsPadding =
        (k !== settings.proportionsPadding) ? k : false;
      },
      start() {
        window.$('#carousel' + this.object.id).slick('slickPlay');
      },
      stop() {
        window.$('#carousel' + this.object.id).slick('slickPause');
      },
    },
  };
</script>
