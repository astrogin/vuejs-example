<template>
  <div class="text-style">
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <p class="library__description">
            Create
            <b class="library__description__selection__small __text">
              custom
            </b> text style or choose one of your
            <b class="library__description__selection __text">favorites.</b>
          </p>
        </div>
      </div>
    </div>
    <div
      v-if="linkStyle.length > 0"
      class="modal-sidebar__settings-item modal-sidebar__settings-item-select">
      <div class="row style-row">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <div class="w100p">
            <el-collapse v-model="customStylesState">
              <el-collapse-item name="1">
                <template slot="title">
                  <span class="box-select-arrow">
                    <span
                      :class="{'custom-style': !this.object['selected-style']}"
                      :style="[customStyle, {'font-size': '25px'}]">
                      <img
                        v-if="!this.object['selected-style']"
                        src="~assets/icons/rightbar-settings.svg">
                      {{customStyleTitle}}
                    </span>
                  </span>
                </template>
                <div
                  v-for="(style, index) in linkStyle"
                  :key="index"
                  :style="[styleObjectToCss(style), {'font-size': '25px'}]"
                  class="pointer custom-style__item"
                  @click="changeStyle(style, index)">
                  {{style.name}}
                </div>
              </el-collapse-item>
            </el-collapse>
          </div>
        </div>
      </div>
    </div>
    <transition name="el-zoom-in-top">
      <div v-show="customStylesState.length < 1">
        <google-fonts-selector
          :object="object"
          @change="updateGoogleFonts(); clearSelectedCustomStyle()"
        />
        <div class="modal-sidebar__settings-item">
          <div class="row style-row">
            <div class="col-xs-12 d-flex align-items-center just-content-end">
              <select-with-tooltip
                v-model="object['font-weight']"
                single
                @change="clearSelectedCustomStyle">
                <el-option
                  v-for="(weight, index) in fontWeights"
                  :value="weight.value"
                  :label="weight.name"
                  :key="index"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item
          modal-sidebar__settings-item_color">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Color</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <e-color-picker
                v-model="object['color']"
                :selectors="simpleColorLib"
                no-buttons
                show-alpha
                @active-change="
                  object['color'] = $event;
                  clearSelectedCustomStyle()
                "/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item modal-sidebar__settings-text">
          <div
            :class="{'acitve-coefficient': object.proportionsText !== false}"
            class="text-size"
            @click="setProportionsText"/>
          <div class="row mb-20">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Size</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['font-size']"
                unit="PX"
                class="input-width-border"
                @input="clearSelectedCustomStyle"/>
            </div>
          </div>
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Line spacing</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <div class="input">
                <input-number-changer
                  v-model.number="object['line-height']"
                  unit="PX"
                  class="input-width-border"
                  @input="clearSelectedCustomStyle"/>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="object['letter-spacing'] != undefined"
          class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Letter spacing</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['letter-spacing']"
                unit="PX"
                class="input-width-border"
                @input="clearSelectedCustomStyle"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Capitalization</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end p0">
              <select-with-tooltip
                v-model="object['text-transform']"
                @change="clearSelectedCustomStyle">
                <el-option
                  v-for="(capitalization, index) in textTransforms"
                  :value="capitalization.name"
                  :label="capitalization.name"
                  :key="index"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 mb-15">
              <h3 class="settings__section__title">Text style</h3>
            </div>
          </div>
          <div class="row d-flex align-items-center">
            <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 d-flex">
              <span
                :class="{'selected': object['font-style'] === 'italic'}"
                class="icon-style-italics"
                @click="setTextStyle('italic')"/>
              <span
                :class="{'selected': object['text-decoration'] === 'underline'}"
                class="icon-style-underline"
                @click="setTextDecoration('underline')"/>
              <span
                :class="{
                  'selected': object['text-decoration'] === 'line-through'
                }"
                class="icon-style-line-through"
                @click="setTextDecoration('line-through')"/>
            </div>
          </div>
        </div>
        <div
          v-if="object['text-align'] != undefined"
          class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 mb-15">
              <h3 class="settings__section__title">Text align</h3>
            </div>
            <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
              <div :class="currentTextAlign('left')" class="align_cmd">
                <span class="align-left" @click="setTextAlign('left')"/>
              </div>

              <div :class="currentTextAlign('center')" class="align_cmd">
                <span class="align-center" @click="setTextAlign('center')"/>
              </div>

              <div :class="currentTextAlign('right')" class="align_cmd">
                <span class="align-right" @click="setTextAlign('right')"/>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <transition name="el-zoom-in-center">
              <div
                v-if="customStyleTitle === 'Custom style'"
                class="modal-sidebar__settings-save-in-library"
                @click="saveInLibrary">
                <font-awesome-layers class="plus-container">
                  <font-awesome-icon icon="circle"/>
                  <font-awesome-icon icon="plus" class="plus" />
                </font-awesome-layers>
                <span>Save in library</span>
              </div>
              <div v-else class="modal-sidebar__settings-saved-in-library">
                Saved in library
              </div>
            </transition>
          </div>
        </div>
      </div>
    </transition>
    <transition name="el-zoom-in-bottom">
      <div v-if="alert" class="modal-sidebar__alert success">
        The text style is saved!
      </div>
    </transition>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {mapActions, mapGetters} from 'vuex';
  import {COMMON_DATA} from 'config/common-data.js';
  import {styleObjectToCss} from 'utils/utils';
  import GoogleFontsSelector from 'parts/GoogleFontsSelector';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      GoogleFontsSelector,
      selectWithTooltip,
    },
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        isActive: true,
        error: null,
        textTransforms: COMMON_DATA['text-transforms'],
        fontWeights: COMMON_DATA['font-weights'],
        stateSelect: 'default',
        customStylesState: [],
        canClear: true,
        alert: false,
      };
    },
    computed: {
      ...mapGetters([
        'simpleColorLib',
      ]),
      proportions() {
        return (this.object !== undefined) ? {
          fontSize: this.object['font-size'],
          lineHeight: this.object['line-height'],
        } : null;
      },
      linkStyle() {
        return this.$store.getters.linkStyle;
      },
      customStyleTitle() {
        return this.object['selected-style'] !== undefined ?
          this.object['selected-style'].style.name :
          'Custom style';
      },
      customStyle() {
        const sel = this.object['selected-style'];
        return sel !== undefined ? this.styleObjectToCss(sel.style) : {};
      },
    },
    watch: {
      'proportions': function(val, oldVal) {
        if (this.object !== undefined && this.object.proportionsText!==false) {
          if (oldVal.fontSize !== val.fontSize) {
            this.object['line-height'] =
              Math.max(val.fontSize + this.object.proportionsText, 0);
          } else if (oldVal.lineHeight !== val.lineHeight) {
            this.object['font-size'] =
              Math.max(val.lineHeight - this.object.proportionsText, 0);
          }
        }
      },
    },
    methods: {
      ...mapActions(['addLinkStyle', 'updateGoogleFonts']),
      currentTextAlign(value) {
        if (this.object['text-align'] === value) {
          return 'current';
        }
      },
      setProportionsText() {
        let coefficient = this.object['line-height'] - this.object['font-size'];
        this.object.proportionsText =
        (coefficient !== this.object.proportionsText) ? coefficient : false;
        this.clearSelectedCustomStyle();
      },
      setTextAlign(value) {
        this.object['text-align'] = value;
        this.clearSelectedCustomStyle();
      },

      setTextDecoration(value) {
        if (this.object['text-decoration'] === value) {
          this.object['text-decoration'] = 'none';
        } else {
          this.object['text-decoration'] = value;
        }

        this.clearSelectedCustomStyle();
      },

      setTextStyle(value) {
        if (this.object['font-style'] === value) {
          this.object['font-style'] = 'normal';
        } else {
          this.object['font-style'] = value;
        }

        this.clearSelectedCustomStyle();
      },

      setTextDecorationHover(value) {
        if (this.object['hover']['text-decoration'] === value) {
          this.object['hover']['text-decoration'] = 'none';
        } else {
          this.object['hover']['text-decoration'] = value;
        }

        this.clearSelectedCustomStyle();
      },

      setTextStyleHover(value) {
        if (this.object['hover']['font-style'] === value) {
          this.object['hover']['font-style'] = 'normal';
        } else {
          this.object['hover']['font-style'] = value;
        }

        this.clearSelectedCustomStyle();
      },

      styleObjectToCss,

      changeStyle(style, index) {
        this.canClear = false;
        this.object['font-family'] = style.fontFamily;
        this.object['font-weight'] = style.fontWeight;
        this.object['color'] = style.color;
        this.object['font-size'] = style.fontSize;
        this.object['line-height'] = style.lineSpacing;
        this.object['letter-spacing'] = style.letterSpacing;
        this.object['text-transform'] = style.textTransform;
        this.object['font-style'] = style.fontStyle;
        this.object['text-decoration'] = style.textDecoration;
        this.object['text-align'] = style.textAlign;
        this.object['proportionsText'] = style.proportions;

        Vue.set(this.object, 'selected-style', {style, index});

        this.customStylesState.pop();

        setTimeout(() => {
          this.canClear = true;
        }, 100);
      },

      clearSelectedCustomStyle() {
        if (this.canClear) {
          Vue.delete(this.object, 'selected-style');
        }
      },

      saveInLibrary() {
        const stl = {
          name: 'Saved Style',
          fontFamily: this.object['font-family'],
          fontWeight: this.object['font-weight'],
          color: this.object['color'],
          fontSize: this.object['font-size'],
          lineSpacing: this.object['line-height'],
          letterSpacing: this.object['letter-spacing'],
          textTransform: this.object['text-transform'],
          fontStyle: this.object['font-style'],
          textDecoration: this.object['text-decoration'],
          textAlign: this.object['text-align'],
          proportions: this.object['proportionsText'],
        };

        const newStyle = Object.assign({}, stl);

        this.addLinkStyle(newStyle);
        this.changeStyle(newStyle, this.linkStyle.length - 1);
        this.alert = true;
        setTimeout(() => {
          this.alert = false;
        }, 1000);
      },
    },
  };
</script>
