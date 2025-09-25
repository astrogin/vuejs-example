<template>
  <el-collapse>
    <el-collapse-item title="Margin" name="1">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-9 col-xs-9 d-flex align-items-center">
            <h3 class="settings__section__title">Top margin</h3>
          </div>
          <div class="col-xs-3 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['margin-top']"
              :min="-200"
              :max="200"
              unit="PX"
              class="input-width-border" />
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-9 col-xs-9 d-flex align-items-center">
            <h3 class="settings__section__title">Bottom margin</h3>
          </div>
          <div class="col-xs-3 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['margin-bottom']"
              :min="-200"
              :max="200"
              unit="PX"
              class="input-width-border" />
          </div>
        </div>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
  };
</script>
