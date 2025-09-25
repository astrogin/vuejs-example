<template>
  <div
    v-if="object['opacity'] !== undefined"
    class="modal-sidebar__settings-item"
  >
    <div class="row">
      <div class="col-xs-7 d-flex align-items-center">
        <h3 class="settings__section__title">Transparency</h3>
      </div>
      <div class="col-xs-5 d-flex align-items-center just-content-end">
        <input-number-changer
          v-model.number="object['opacity']"
          :max="1"
          :min="0"
          :step="0.1"
          type="text"
          class="input-width-border"
          placeholder="0"/>
      </div>
    </div>
  </div>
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
