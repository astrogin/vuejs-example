<template>
  <div
    v-if="object['border-width'] !== undefined"
    class="modal-sidebar__settings-item">
    <div class="row d-flex align-items-center">
      <div class="col-xs-7 d-flex align-items-center">
        <h3 class="settings__section__title">Border</h3>
      </div>
      <div class="col-xs-5 d-flex just-content-end">
        <input-number-changer
          v-model.number="borderWidthValue"
          unit="PX"
          class="input-width-border with-color"/>
        <e-color-picker
          v-model="object['border-color']"
          :selectors="simpleColorLib"
          no-buttons
          show-alpha
          @active-change="object['border-color'] = $event"/>
      </div>
    </div>
    <div
      v-if="object['border-style'] !== undefined && !noStyle"
      class="row d-flex align-items-center">
      <div class="col-xs-6 d-flex align-items-center">
        <h3 class="settings__section__title">Style</h3>
      </div>
      <div class="col-xs-6 d-flex align-items-center just-content-end">
        <div class="element-box-select border-type">
          <el-select v-model="object['border-style']" placeholder="Style">
            <div slot="prefix">
              <div
                :style="{'border-top-style': object['border-style']}"
                class="border-style-select-input"/>
            </div>
            <el-option
              v-for="border in borderTypes"
              :key="border"
              :value="border">
              <div
                :style="{'border-top-style': border}"
                class="border-style-select"/>
            </el-option>
          </el-select>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
  import {mapGetters} from 'vuex';
  import {COMMON_DATA} from 'config/common-data.js';

  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
      noStyle: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      ...mapGetters([
        'simpleColorLib',
      ]),
      borderTypes() {
        return COMMON_DATA['border-types'];
      },
      borderWidthValue: {
        get() {
          if (typeof this.object['border-width'] === 'number') {
            return this.object['border-width'];
          } else {
            return this.object['border-width'].all;
          }
        },

        set(newValue) {
          if (typeof this.object['border-width'] === 'number') {
            this.object['border-width'] = newValue;
          } else {
            this.object['border-width'].all = newValue;
          }
        },
      },
    },
  };
</script>
