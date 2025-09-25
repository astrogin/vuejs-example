<template>
  <div class="modal-sidebar__settings-border">
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Sms checkbox</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['sms-text']" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Phone field</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['phone-placeholder']" placeholder="Your text" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Sms notice</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item['sms-notice']" placeholder="Your text" class="modal-sidebar__settings-input">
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
