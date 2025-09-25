<template>
  <div
    v-if="object['border-radius'] !== undefined"
    class="modal-sidebar__settings-item">
    <div class="row">
      <div class="col-xs-7 d-flex align-items-center">
        <h3 class="settings__section__title">Radius</h3>
      </div>
      <div class="col-xs-5 d-flex align-items-center just-content-end">
        <input-number-changer
          v-model.number="borderValue"
          unit="PX"
          class="input-width-border"/>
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
    computed: {
      borderValue: {
        get() {
          if (typeof this.object['border-radius'] === 'number') {
            return this.object['border-radius'];
          } else {
            return this.object['border-radius'].all;
          }
        },

        set(newValue) {
          if (typeof this.object['border-radius'] === 'number') {
            this.object['border-radius'] = newValue;
          } else {
            this.object['border-radius'].all = newValue;
          }
        },
      },
    },
  };
</script>
