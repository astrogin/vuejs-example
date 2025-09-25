<template>
  <div>
    <el-collapse>
      <el-collapse-item title="Size" name="1">
        <div
          v-if="toolsElement.type === 'container'"
          class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Width</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <div class="box-select">
                <select v-model="currentContainer.type">
                  <option
                    v-for="option in widthTypes"
                    :key="option.name"
                    :value="option.name">{{option.label}}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="anyPropertyExists('margin-top', 'margin-bottom')"
          :class="{'modal-sidebar__settings-text': proportionsMarginV}"
          class="modal-sidebar__settings-item">
          <div
            v-if="proportionsMarginV"
            :class="{'acitve-coefficient': object['margin-v-lock'] !== false}"
            class="text-size"
            @click="toggleLock('margin-v-lock')"/>
          <div
            v-if="isPropExists('margin-top')"
            :class="{'mb-20': proportionsMarginV}"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Top margin</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['margin-top']"
                :min="-200"
                :max="200"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
          <div
            v-if="isPropExists('margin-bottom')"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Bottom margin</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['margin-bottom']"
                :min="-200"
                :max="200"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
        <div
          v-if="anyPropertyExists('margin-left', 'margin-right')"
          :class="{'modal-sidebar__settings-text': proportionsMarginH}"
          class="modal-sidebar__settings-item">
          <div
            v-if="proportionsMarginH"
            :class="{'acitve-coefficient': object['padding-h-lock'] !== false}"
            class="text-size"
            @click="toggleLock('margin-h-lock')"/>
          <div
            v-if="isPropExists('margin-left')"
            :class="{'mb-20': proportionsMarginH}"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Left margin</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['margin-left']"
                :min="-200"
                :max="200"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
          <div
            v-if="isPropExists('margin-right')"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Right margin</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['margin-right']"
                :min="-200"
                :max="200"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
        <div
          v-if="anyPropertyExists('padding-left', 'padding-right')"
          :class="{'modal-sidebar__settings-text': proportionsPaddingH}"
          class="modal-sidebar__settings-item">
          <div
            v-if="proportionsPaddingH"
            :class="{'acitve-coefficient': object['padding-h-lock'] !== false}"
            class="text-size"
            @click="toggleLock('padding-h-lock')"/>
          <div
            v-if="isPropExists('padding-left')"
            :class="{'mb-20': proportionsPaddingH}"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Left padding</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['padding-left']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
          <div
            v-if="isPropExists('padding-right')"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Right padding</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['padding-right']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
        <div
          v-if="anyPropertyExists('padding-top', 'padding-bottom')"
          :class="{'modal-sidebar__settings-text': proportionsPaddingV}"
          class="modal-sidebar__settings-item">
          <div
            v-if="proportionsPaddingV"
            :class="{'acitve-coefficient': object['padding-v-lock'] !== false}"
            class="text-size"
            @click="toggleLock('padding-v-lock')"/>
          <div
            v-if="isPropExists('padding-top')"
            :class="{'mb-20': proportionsPaddingV}"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Top padding</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['padding-top']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
          <div
            v-if="isPropExists('padding-bottom')"
            class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Bottom padding</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input-number-changer
                v-model.number="object['padding-bottom']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import InputNumberChanger from 'plugins/InputNumberChanger';
  import { COMMON_DATA } from 'config/common-data';
  import _isNumber from 'lodash.isnumber';
  import _isString from 'lodash.isstring';
  import _isBoolean from 'lodash.isboolean';
  import _camelCase from 'lodash.camelcase';
  import { mapGetters } from 'vuex';

  export default {
    components: {
      InputNumberChanger,
    },
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        widthTypes: COMMON_DATA.widthTypes,
      };
    },
    computed: {
      ...mapGetters([
        'toolsElement',
        'currentContainer',
      ]),
      proportionsMarginV() {
        return (this.isPropExists('margin-v-lock')) ? {
          marginTop: this.object['margin-top'],
          marginBottom: this.object['margin-bottom'],
        } : null;
      },
      proportionsMarginH() {
        return (this.isPropExists('margin-h-lock')) ? {
          marginLeft: this.object['margin-left'],
          marginRight: this.object['margin-right'],
        } : null;
      },
      proportionsPaddingH() {
        return (this.isPropExists('padding-h-lock')) ? {
          paddingLeft: this.object['padding-left'],
          paddingRight: this.object['padding-right'],
        } : null;
      },
      proportionsPaddingV() {
        return (this.isPropExists('padding-v-lock')) ? {
          paddingTop: this.object['padding-top'],
          paddingBottom: this.object['padding-bottom'],
        } : null;
      },
    },
    watch: {
      proportionsMarginV(val, oldVal) {
        this.handleLockedChange('margin-v-lock', { val, oldVal });
      },
      proportionsMarginH(val, oldVal) {
        this.handleLockedChange('margin-h-lock', { val, oldVal });
      },
      proportionsPaddingV(val, oldVal) {
        this.handleLockedChange('padding-v-lock', { val, oldVal });
      },
      proportionsPaddingH(val, oldVal) {
        this.handleLockedChange('padding-h-lock', { val, oldVal });
      },
    },
    methods: {
      isPropExists(prop) {
        return _isNumber(this.object[prop])
          || _isBoolean(this.object[prop])
          || _isString(this.object[prop]);
      },
      anyPropertyExists(prop1, prop2) {
        return this.isPropExists(prop1) || this.isPropExists(prop2);
      },
      bothPropertiesExists(prop1, prop2) {
        return this.isPropExists(prop1) && this.isPropExists(prop2);
      },
      handleLockedChange(lockProp, { val, oldVal }) {
        const { prop1, prop2, unsigned } = this.lockToProps(lockProp);
        if (_isNumber(this.object[lockProp])) {
          if (val[_camelCase(prop1)] !== oldVal[_camelCase(prop1)]) {
            this.object[prop2] = unsigned
              ? Math.max(val[_camelCase(prop1)] - this.object[lockProp], 0)
              : val[_camelCase(prop1)] - this.object[lockProp];
          } else if (val[_camelCase(prop2)] !== oldVal[_camelCase(prop2)]) {
            this.object[prop1] = unsigned
              ? Math.max(val[_camelCase(prop2)] + this.object[lockProp], 0)
              : val[_camelCase(prop2)] + this.object[lockProp];
          }
        }
      },
      lockToProps(lockProp) {
        let props = {};
        switch (lockProp) {
        case 'margin-v-lock':
          props = { prop1: 'margin-top', prop2: 'margin-bottom' };
          break;
        case 'margin-h-lock':
          props = { prop1: 'margin-left', prop2: 'margin-right' };
          break;
        case 'padding-v-lock':
          props = { prop1: 'padding-top', prop2: 'padding-bottom', unsigned: true };
          break;
        case 'padding-h-lock':
          props = { prop1: 'padding-left', prop2: 'padding-right', unsigned: true };
          break;
        default:
          break;
        }
        return props;
      },
      toggleLock(lockProp) {
        if (_isNumber(this.object[lockProp])) {
          this.object[lockProp] = false;
        } else if (this.object[lockProp] === false) {
          const { prop1, prop2 } = this.lockToProps(lockProp);
          this.object[lockProp] = this.object[prop1] - this.object[prop2];
        }
      },
    },
  };
</script>
