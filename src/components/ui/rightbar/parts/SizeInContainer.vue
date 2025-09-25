<template>
  <el-collapse>
    <el-collapse-item title="Size" name="1">
      <div v-if="customWidth" class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Container size</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="customWidth['custom-width']">
              <el-option value="custom" label="Custom"/>
              <el-option value="same" label="Same as column"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div
        v-if="customWidth && customWidth['custom-width'] === 'custom'"
        class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="customWidth['width']"
              class="input-width-border with-select"/>
            <div class="element-box-select">
              <el-select v-model="customWidth['width-type']">
                <el-option value="px"/>
                <el-option value="%"/>
              </el-select>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="object['margin-top'] !== undefined"
        class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Top margin</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['margin-top']"
              :min="-200"
              :max="200"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div
        v-if="object['proportionsPadding'] !== undefined"
        class="modal-sidebar__settings-item modal-sidebar__settings-text">
        <div
          :class="{
            'acitve-coefficient': object.proportionsPadding!==false
          }"
          class="text-size"
          @click="setProportions(1)"/>
        <div class="row d-flex mb-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Left padding</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-left']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Right padding</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <div class="input">
              <input-number-changer
                v-model.number="object['padding-right']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="object['proportionsPadding2'] !== undefined"
        class="modal-sidebar__settings-item modal-sidebar__settings-text">
        <div
          :class="{
            'acitve-coefficient': object.proportionsPadding2!==false
          }"
          class="text-size"
          @click="setProportions(2)"/>
        <div class="row d-flex mb-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Top padding</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-top']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Bottom padding</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <div class="input">
              <input-number-changer
                v-model.number="object['padding-bottom']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {type: Object, required: true},
      customWidth: {type: Object, default: null},
    },
    computed: {
      proportions() {
        return (this.object !== undefined) ? {
          left: this.object['padding-left'],
          right: this.object['padding-right'],
        } : null;
      },
      proportions2() {
        return (this.object !== undefined) ? {
          top: this.object['padding-top'],
          bottom: this.object['padding-bottom'],
        } : null;
      },
    },
    watch: {
      'proportions': function(val, oldVal) {
        if (this.object !== undefined
          && this.object.proportionsPadding !== false) {
            if (oldVal.left !== val.left) {
              this.object['padding-right'] =
                Math.max(val.left +
                this.object.proportionsPadding, 0);
            } else if (oldVal.right !== val.right) {
              this.object['padding-left'] =
                Math.max(val.right -
                this.object.proportionsPadding, 0);
            }
          }
      },
      'proportions2': function(val, oldVal) {
        if (this.object !== undefined
          && this.object.proportionsPadding2 !== false) {
            if (oldVal.top !== val.top) {
              this.object['padding-bottom'] =
                Math.max(val.top +
                this.object.proportionsPadding2, 0);
            } else if (oldVal.bottom !== val.bottom) {
              this.object['padding-top'] =
                Math.max(val.bottom -
                this.object.proportionsPadding2, 0);
            }
          }
      },
    },
    methods: {
      setProportions(i) {
        if (i === 1) {
          const k = this.object['padding-right'] - this.object['padding-left'];
          this.object.proportionsPadding =
          (k !== this.object.proportionsPadding) ? k : false;
        } else {
          const k = this.object['padding-bottom'] - this.object['padding-top'];
          this.object.proportionsPadding2 =
          (k !== this.object.proportionsPadding2) ? k : false;
        }
      },
    },
  };
</script>
