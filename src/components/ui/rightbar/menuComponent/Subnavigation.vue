<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <sub-menu-style-settings :object="deviceSettings.settings"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object"/>
  </div>

</template>

<script>
  import subMenuStyleSettings
    from 'components/ui/rightbar/menuComponent/parts/SubMenuStyle';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      subMenuStyleSettings,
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
