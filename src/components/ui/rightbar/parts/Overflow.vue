<template>
  <div
    v-if="object['overflow'] !== undefined"
    class="modal-sidebar__settings-item"
  >
    <div class="row d-flex align-items-center">
      <div class="col-xs-4 d-flex align-items-center">
        <h3 class="settings__section__title">Overflow</h3>
      </div>
      <div class="col-xs-8 d-flex align-items-center just-content-end">
        <select-with-tooltip v-model="object.overflow">
          <el-option label="Visible" value="visible"/>
          <el-option label="Scroll" value="scroll"/>
          <el-option label="Hidden" value="hidden"/>
          <el-option label="Auto" value="auto"/>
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
