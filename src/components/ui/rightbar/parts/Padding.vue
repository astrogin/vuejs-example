<template>
  <el-collapse>
    <el-collapse-item title="Padding" name="1">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Padding top</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-top']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Padding right</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-right']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Padding bottom</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-bottom']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Padding left</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="object['padding-left']"
              unit="PX"
              class="input-width-border"/>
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
