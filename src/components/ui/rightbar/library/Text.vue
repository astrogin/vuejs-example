<template>
  <div class="library">
    <div
      v-if="!isEditStyleText && !isCreateStyleText"
      class="library-box__start" >
      <div v-if="linkStyle.length">
        <div>
          <el-collapse v-for="(style, index) in linkStyle" :key="index">
            <el-collapse-item name="1" class="library custom-collapse-title">
              <div
                slot="title"
                :style="[
                  styleObjectToCss(style),
                  {'font-size': '25px', 'padding-right': '25px'}]">
                {{style.name}}
              </div>
              <div class="row mb20">
                <div
                  class="col-sm-12
                    d-flex
                    align-items-center
                    just-content-between"
                  style="padding: 0 25px">
                  <div
                    class="text-style__settings"
                    @click="editStyle(index)">
                    Settings
                  </div>
                  <div
                    class="text-style__duplicate"
                    @click="duplicateStyle(index)">
                    Duplicate
                  </div>
                  <div
                    class="text-style__delete"
                    @click="destroyStyle(index)">
                    Delete
                  </div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
        <div class="box-library__add-style box-btn-mew-style ">
          <button class="library__add-style" @click="createNewStyle">
            Add new text style
          </button>
        </div>
      </div>
      <div v-else>
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <h2 class="library-start"><b>Start</b> right now!</h2>
          </div>
        </div>
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <p class="library__description">This is the place where you can
              <b class="library__description__selection __text">
                store text styles and
              </b> use
              <b class="library__description__selection __text">them at any</b>
              &nbsp;
              time.
            </p>
          </div>
        </div>
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <div class="box-library__add-style first">
              <button class="library__add-style" @click="createNewStyle">
                Add new text style
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="isEditStyleText || isCreateStyleText" class="new-font">
      <input
        v-model="styleEdit.name"
        placeholder="Style name"
        class="settings__title-page mt20">
      <google-fonts-selector
        :object="styleEdit"
        obj-key="fontFamily"
        class="mr-20 ml-20"
      />
      <div class="modal-sidebar__settings-item  mr-20 ml-20">
        <div class="row style-row">
          <div class="col-xs-12 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="styleEdit.fontWeight" single>
              <el-option :value="100"/>
              <el-option :value="200"/>
              <el-option :value="300"/>
              <el-option :value="400"/>
              <el-option :value="500"/>
              <el-option :value="600"/>
              <el-option :value="700"/>
              <el-option :value="800"/>
              <el-option :value="900"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item
        modal-sidebar__settings-item_color
        mr-20 ml-20">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Color</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <el-color-picker
              v-model="styleEdit.color"
              show-alpha
              @active-change="textColor = $event" />
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item
        modal-sidebar__settings-text
        mr-20 ml-20">
        <div
          :class="{'acitve-coefficient': styleEdit.proportions !== false}"
          class="text-size"
          @click="setProportions"/>
        <div class="row mb-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Size</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="styleEdit.fontSize"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Line spacing</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <div class="input">
              <input-number-changer
                v-model.number="styleEdit.lineSpacing"
                unit="PX"
                class="input-width-border"
                style="max-width: 60px;"/>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item  mr-20 ml-20">
        <div class="row">
          <div class="col-xs-8 d-flex align-items-center">
            <h3 class="settings__section__title">Letter spacing</h3>
          </div>
          <div class="col-xs-4 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="styleEdit.letterSpacing"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item  mr-20 ml-20">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Capitalization</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="styleEdit.textTransform">
              <el-option value="none"/>
              <el-option value="uppercase"/>
              <el-option value="lowercase"/>
              <el-option value="capitalize"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item  mr-20 ml-20">
        <div class="row d-flex align-items-center">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 mb-15">
            <h3 class="settings__section__title">Text style</h3>
          </div>
        </div>
        <div class="row d-flex align-items-center">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 d-flex">
            <span
              :class="{'selected': styleEdit.fontStyle === 'italic'}"
              class="icon-style-italics"
              @click="setTextStyle('italic')" />
            <span
              :class="{'selected': styleEdit.textDecoration === 'underline'}"
              class="icon-style-underline"
              @click="setTextDecoration('underline')" />
            <span
              :class="{'selected': styleEdit.textDecoration === 'line-through'}"
              class="icon-style-line-through"
              @click="setTextDecoration('line-through')" />
          </div>
        </div>
      </div>
      <div  class="modal-sidebar__settings-item  mr-20 ml-20">
        <div class="row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 mb-15">
            <h3 class="settings__section__title">Text align</h3>
          </div>
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <div :class="currentTextAlign('left')" class="align_cmd">
              <span class="align-left" @click="setTextAlign('left')" />
            </div>

            <div :class="currentTextAlign('center')" class="align_cmd">
              <span class="align-center" @click="setTextAlign('center')" />
            </div>

            <div :class="currentTextAlign('right')" class="align_cmd">
              <span class="align-right" @click="setTextAlign('right')" />
            </div>
          </div>
        </div>
      </div>

      <div class="section__btn w100p ml-20">
        <button
          :disabled="styleEdit.name === ''"
          class="section__btn__save w100p"
          @click="saveLinkStyle">
          save
        </button>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions} from 'vuex';
  import {styleObjectToCss} from 'utils/utils';
  import GoogleFontsSelector from 'parts/GoogleFontsSelector';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      GoogleFontsSelector,
      selectWithTooltip,
    },
    data() {
      return {
        error: null,
        isEditStyleText: false,
        isCreateStyleText: false,
        styleEdit: null,
        styleDefault: {
          name: '',
          fontFamily: 'Titillium Web',
          fontWeight: '100',
          color: '#000',
          fontSize: 16,
          lineSpacing: 16,
          letterSpacing: 1,
          textTransform: 'none',
          fontStyle: 'normal',
          textDecoration: 'none',
          textAlign: 'left',
          proportions: false,
        },
      };
    },
    computed: {
      linkStyle() {
        return this.$store.getters.linkStyle;
      },
      object() {
        return this.$store.getters.pageStyle;
      },
      proportions() {
        return (this.styleEdit !== null) ? {
          fontSize: this.styleEdit.fontSize,
          lineHeight: this.styleEdit.lineSpacing,
        } : null;
      },
    },
    watch: {
      'proportions': function(val, oldVal) {
        if (this.styleEdit !== null && this.styleEdit.proportions !== false) {
          if (oldVal.fontSize !== val.fontSize) {
            this.styleEdit.lineSpacing =
              Math.max(val.fontSize + this.styleEdit.proportions, 0);
          } else if (oldVal.lineHeight !== val.lineHeight) {
            this.styleEdit.fontSize =
              Math.max(val.lineHeight - this.styleEdit.proportions, 0);
          }
        }
      },
    },
    created() {
      this.unwatchLinkStyle = this.$store.watch(
        (state) => state.linkStyle,
        (newValue) => {
          this.$bus.$emit('updateHead');
          this.$store.commit('ADD_LINKSTYLE_HASH', JSON.stringify(newValue));
        },
        {deep: true}
      );
    },
    beforeDestroy() {
      this.unwatchLinkStyle();
    },
    methods: {
      ...mapActions([
        'addLinkStyle',
        'removeLinkStyle',
      ]),
      currentTextAlign(value) {
        if (this.styleEdit.textAlign === value) {
          return 'current';
        }
      },
      setTextAlign(value) {
        this.styleEdit.textAlign = value;
      },
      setTextDecoration(value) {
        if (this.styleEdit.textDecoration === value) {
          this.styleEdit.textDecoration = 'none';
        } else {
          this.styleEdit.textDecoration = value;
        }
      },
      setTextStyle(value) {
        if (this.styleEdit.fontStyle === value) {
          this.styleEdit.fontStyle = 'normal';
        } else {
          this.styleEdit.fontStyle = value;
        }
      },
      editStyle(index) {
        this.styleEdit = this.linkStyle[index];
        this.isEditStyleText = true;
      },
      destroyStyle(index) {
        this.linkStyle.splice(index, 1);
      },
      duplicateStyle(index) {
        this.addLinkStyle(Object.assign({}, this.linkStyle[index]));
      },
      createNewStyle(index) {
        this.styleEdit = Object.assign({}, this.styleDefault);
        this.isCreateStyleText = true;
      },
      saveLinkStyle() {
        if (!this.isEditStyleText) {
          this.addLinkStyle(Object.assign({}, this.styleEdit));
        }
        this.isEditStyleText = false;
        this.isCreateStyleText = false;

        this.styleEdit = Object.assign({}, this.styleDefault);
      },

      styleObjectToCss,

      setProportions() {
        let coefficient = this.styleEdit.lineSpacing - this.styleEdit.fontSize;
        this.styleEdit.proportions =
        (coefficient !== this.styleEdit.proportions) ? coefficient : false;
      },
    },
  };
</script>
<style>
  .el-collapse-item.library .el-collapse-item__header {
    text-transform: inherit;
    line-height: inherit;
    font-family: inherit;
    font-size: inherit;
    font-size: inherit;
  }
</style>
