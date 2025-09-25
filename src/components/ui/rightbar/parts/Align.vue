<template>
  <div class="modal-sidebar__settings-item">
    <div class="row d-flex align-items-center">
      <div class="col-xs-6">
        <h3 class="settings__section__title">Align</h3>
      </div>
      <div class="col-xs-6">
        <select-with-tooltip v-model="object[attribute]">
          <el-option label="Left" value="left"/>
          <el-option label="Center" value="center"/>
          <el-option label="Right" value="right"/>
          <el-option v-if="inner" label="Inherit" value="inner"/>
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
      inner: {
        type: Boolean,
        default: true,
      },
      attribute: {
        type: String,
        default: 'text-align',
      },
    },
  };
</script>
