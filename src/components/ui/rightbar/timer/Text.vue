<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <tabs-component first="Number" second="Labels"/>
      <div v-if="isFirstTab">
        <text-settings :object="deviceSettings.settings.style.numbers"/>
      </div>
      <div v-if="!isFirstTab">
        <text-settings :object="deviceSettings.settings.style.labels"/>
      </div>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import textSettings from 'parts/Text';
  import responsiveness from 'mixins/responsiveness';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      textSettings,
    },
    mixins: [responsiveness, tabMixins],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
