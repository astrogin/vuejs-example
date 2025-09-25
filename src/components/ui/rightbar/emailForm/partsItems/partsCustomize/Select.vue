<template>
  <div class="modal-sidebar__settings-border">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-5 d-flex align-items-center">
          <h3 class="settings__section__title">Input type</h3>
        </div>
        <div class="col-xs-7 d-flex align-items-center just-content-end">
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
    <template v-if="item['input-type'] == 'custom'">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-12 d-flex align-items-center">
            <h3 class="settings__section__title">Custom type name</h3>
          </div>
          <div class="col-xs-12 d-flex align-items-center just-content-end">
            <input v-model="item['input-custom-name']" placeholder="Your name" class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-12">
            <button class="library__add-library" @click="addOption">
              Add new option
            </button>
          </div>
        </div>
      </div>
      <div
        v-if="item['input-custom'].length"
        class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6">
            <h3 class="settings__section__title">Value</h3>
          </div>
          <div class="col-xs-6">
            <h3 class="settings__section__title">Label</h3>
          </div>
        </div>
        <div
          v-for="(custom, index) in item['input-custom']"
          v-if="item['input-custom'].length"
          :key="index"
          class="row d-flex align-items-center cwr">
          <div class="col-xs-6">
            <input v-model="item['input-custom'][index].value" class="modal-sidebar__settings-input">
          </div>
          <div class="col-xs-6">
            <input v-model="item['input-custom'][index].label" class="modal-sidebar__settings-input">
          </div>
          <div class="modal-sidebar__settings-delete" @click="deleteOpt(index)">
            <font-awesome-icon icon="times"/>
          </div>
        </div>
      </div>
    </template>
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
        return COMMON_DATA['email-items-select-types'];
      },
    },
    methods: {
      addOption() {
        const num = this.item['input-custom'].length + 1;
        this.item['input-custom'].push({
          value: 'value-' + num,
          label: 'Label ' + num,
        });
      },
      deleteOpt(index) {
        this.item['input-custom'].splice(index, 1);
      },
    },
  };
</script>
