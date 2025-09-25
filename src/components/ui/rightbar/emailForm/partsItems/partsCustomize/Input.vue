<template>
  <div class="modal-sidebar__settings-border">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Input type</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item['input-type']">
            <el-option
              v-for="opt in inputTypes"
              :key="opt.value"
              :value="opt.value"
              :label="opt.label"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div
      v-if="item['input-type'] == 'custom'"
      class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Custom type</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['input-custom-value']" placeholder="Custom type" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Placeholder text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['input-placeholder']" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <part-required :object="item"/>
  </div>
</template>

<script>
  import {COMMON_DATA} from 'config/common-data';
  import partRequired from 'parts/Required';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      partRequired,
      selectWithTooltip,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      inputTypes() {
        return COMMON_DATA['email-items-input-types'];
      },
    },
  };
</script>
