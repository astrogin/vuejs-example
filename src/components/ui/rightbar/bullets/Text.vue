<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <text-settings :object="deviceSettings.settings.style"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import textSettings from 'parts/Text';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      textSettings,
    },
    mixins: [responsiveness],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
