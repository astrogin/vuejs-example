<template>
  <div class="form-billing">
    <input-component :item="addressSettings"/>
    <input-component :item="citySettings"/>
    <div class="row d-flex">
      <div class="col-xs-8">
        <input-component :item="stateSettings"/>
      </div>
      <div class="col-xs-4">
        <input-component :item="zipSettings"/>
      </div>
    </div>
    <select-component :item="selectSettings" custom-list-name="all_countries"/>
  </div>
</template>

<script>
  import inputComponent from './Input';
  import selectComponent from './Select';

  export default {
    components: {
      inputComponent,
      selectComponent,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      addressSettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': this.item.type + '_address',
          'input-placeholder': this.item.address,
        };
      },
      citySettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': this.item.type + '_city',
          'input-placeholder': this.item.city,
        };
      },
      stateSettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': this.item.type + '_state',
          'input-placeholder': this.item.state,
        };
      },
      zipSettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': this.item.type + '_zip',
          'input-placeholder': this.item.zip,
        };
      },
      selectSettings() {
        return {
          'input-type': this.item.type + '_country',
          'required': false,
        };
      },
    },
  };
</script>
