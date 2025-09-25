<template>
  <div class="modal-sidebar__settings-border">
    <div class="email-action">
      <edit-button-actions :item="item"/>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12">
          <h3 class="settings__section__title">Button text</h3>
        </div>
        <div class="col-xs-12">
          <input
            v-model="item.text"
            placeholder="Your text"
            class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12">
          <h3 class="settings__section__title">Sub text</h3>
        </div>
        <div class="col-xs-12">
          <input
            v-model="item['sub-text']"
            placeholder="Your sub text"
            class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import editButtonActions from 'components/ui/rightbar/emailForm/partsItems/ScreenEditButtonAction';

  export default {
    components: {
      editButtonActions,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    methods: {
      removeAction() {
        this.item['action'] = '';
      },
    },
  };
</script>
