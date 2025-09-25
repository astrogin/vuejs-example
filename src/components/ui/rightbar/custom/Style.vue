<template>
  <div v-if="object" class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Height</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.settings.height"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
          <h3 class="settings__section__title">Your custom content</h3>
        </div>
        <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12 mt15">
          <el-input
            v-model="object.settings.content"
            :rows="12"
            resize="vertical"
            type="textarea"
            class="w100p"
            style="height:200px"
            placeholder="Custom content..." />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
