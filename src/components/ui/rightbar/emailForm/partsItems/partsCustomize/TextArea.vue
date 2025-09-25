<template>
  <div class="modal-sidebar__settings-border">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Input type</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item['input-type']">
            <el-option value="none" label="Not Set"/>
            <el-option value="custom" label="Custom type"/>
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
          <input v-model="item['input-custom-type']" placeholder="Custom type" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Placeholder text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['input-placeholder']" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <part-required :object="item"/>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Rows</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item.rows">
            <el-option value="auto" label="Auto"/>
            <el-option value="number" label="Number"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">
            {{item.rows === 'number' ? 'Rows number' : 'Minimum rows'}}
          </h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="item['rows-number']"
            class="input-width-border"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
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
  };
</script>
