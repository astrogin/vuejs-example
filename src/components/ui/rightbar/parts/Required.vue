<template>
  <div class="modal-sidebar__settings-item">
    <div class="row d-flex align-items-center">
      <div class="col-xs-4 d-flex align-items-center">
        <h3 class="settings__section__title">Required</h3>
      </div>
      <div class="col-xs-8 d-flex align-items-center just-content-end">
        <select-with-tooltip v-model="object.required">
          <el-option :value="false" label="Not Required"/>
          <el-option :value="true" label="Required"/>
        </select-with-tooltip>
      </div>
    </div>
  </div>
</template>

<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
  };
</script>
