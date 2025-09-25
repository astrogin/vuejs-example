<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings">
      <icon-settings :object="deviceSettings.settings"/>
      <div v-show="disableable" class="ml-20 mr-20">
        <disable-settings-dialog v-show="disableable" :object="object" />
      </div>
    </div>
    <custom-settings-dialog v-else :object="object"/>
  </div>
</template>


<script>
  import responsiveness from 'mixins/responsiveness';
  import IconSettings from './parts/IconStyle';

  export default {
    components: {
      IconSettings,
    },
    mixins: [responsiveness],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
