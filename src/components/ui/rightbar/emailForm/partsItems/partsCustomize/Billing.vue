<template>
  <div class="modal-sidebar__settings-border">
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Address text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item.address" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">City text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item.city" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">State text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item.state" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Zip text</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item.zip" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
  };
</script>
