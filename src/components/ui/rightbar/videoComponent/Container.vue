<template>
  <div>
    <device-switcher/>
    <div v-if="object && deviceSettings">
      <size-in-container
        :object="deviceSettings.settings.wrapper"
        :custom-width="deviceSettings.settings"/>
      <style-component
        :object="deviceSettings.settings['wrapper']"
        :page-settings="true"
        :align="deviceSettings.settings"
        align-attribute="align"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import sizeInContainer from 'parts/SizeInContainer';
  import styleComponent from 'parts/Style';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      sizeInContainer,
      styleComponent,
    },
    mixins: [responsiveness],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
