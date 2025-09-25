<template>
  <div class="modal-sidebar__settings-border">
    <part-required :object="item"/>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Field name</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['field-name']" placeholder="accepted_terms" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">EU visitors only</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item['eu-only']">
            <el-option :value="true" label="Yes"/>
            <el-option :value="false" label="No"/>
          </select-with-tooltip>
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
