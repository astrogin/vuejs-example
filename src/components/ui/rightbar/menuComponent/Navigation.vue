<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <menu-style-settings :object="deviceSettings.settings"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object"/>
  </div>

</template>

<script>
  import menuStyleSettings
    from 'components/ui/rightbar/menuComponent/parts/MenuStyle';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      menuStyleSettings,
    },
    mixins: [responsiveness],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      currentTextAlign(value) {
        return this.deviceSettings.settings['text-align'] === value ? 'current' : '';
      },
    },
  };
</script>
