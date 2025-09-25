<template>
  <div class="form-sms">
    <div class="form-checkbox" @click="changeState">
      <input
        :checked="formData.receiveSMS"
        :name="formData.receiveSMS"
        type="checkbox">
      <span>
        <label v-html="item['sms-text']"/>
      </span>
    </div>
    <input-component :item="countrySettings"/>
    <input-component :item="mobileSettings"/>
    <p>{{item['sms-notice']}}</p>
  </div>
</template>

<script>
  import Vue from 'vue';
  import inputComponent from './Input';

  export default {
    components: {
      inputComponent,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        formData: {
          receiveSMS: false,
        },
      };
    },
    computed: {
      countrySettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': 'code',
          'input-placeholder': 'Country code for mobile',
        };
      },
      mobileSettings() {
        return {
          'input-type': 'custom',
          'input-custom-value': 'phone',
          'input-placeholder': this.item['phone-placeholder'],
        };
      },
    },
    methods: {
      changeState() {
        Vue.set(this.formData, 'receiveSMS', !this.formData.receiveSMS);
      },
    },
  };
</script>
