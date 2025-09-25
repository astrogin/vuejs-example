<template>
  <div class="text-style">
    <div v-if="object['font-weight']" class="modal-sidebar__settings-item">
      <div class="row style-row">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object['font-weight']" single>
            <el-option
              v-for="(weight, index) in fontWeights"
              :value="weight.value"
              :key="index"
              :label="weight.name" />
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div
      v-if="object['color']"
      class="modal-sidebar__settings-item modal-sidebar__settings-item_color">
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
            @active-change="object['color'] = $event"/>
        </div>
      </div>
    </div>
    <div v-if="object['font-style']" class="modal-sidebar__settings-item">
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
            @click="setTextStyleHover('italic')"/>
          <span
            :class="{'selected': object['text-decoration'] === 'underline'}"
            class="icon-style-underline"
            @click="setTextDecorationHover('underline')"/>
          <span
            :class="{'selected': object['text-decoration'] === 'line-through'}"
            class="icon-style-line-through"
            @click="setTextDecorationHover('line-through')"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import {COMMON_DATA} from 'config/common-data.js';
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
        isActive: true,
        error: null,
        fontWeights: COMMON_DATA['font-weights'],
        stateSelect: 'default',
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      proportions() {
        return (this.object !== undefined) ? {
          fontSize: this.object['font-size'],
          lineHeight: this.object['line-height'],
        } : null;
      },
    },
    watch: {
      'proportions': function(val, oldVal) {
        if (this.object !== undefined && this.object.proportionsText) {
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
      currentTextAlign(value) {
        if (this.object['text-align'] === value) {
          return 'current';
        }
      },
      setProportionsText() {
        let coefficient = this.object['line-height'] - this.object['font-size'];
        this.object.proportionsText =
        (coefficient !== this.object.proportionsText) ? coefficient : false;
      },
      setTextAlign(value) {
        this.object['text-align'] = value;
      },

      setTextDecoration(value) {
        if (this.object['text-decoration'] === value) {
          this.object['text-decoration'] = 'none';
        } else {
          this.object['text-decoration'] = value;
        }
      },

      setTextStyle(value) {
        if (this.object['font-style'] === value) {
          this.object['font-style'] = 'normal';
        } else {
          this.object['font-style'] = value;
        }
      },

      setTextDecorationHover(value) {
        if (this.object['text-decoration'] === value) {
          this.object['text-decoration'] = 'none';
        } else {
          this.object['text-decoration'] = value;
        }
      },

      setTextStyleHover(value) {
        if (this.object['font-style'] === value) {
          this.object['font-style'] = 'normal';
        } else {
          this.object['font-style'] = value;
        }
      },
    },
  };
</script>
