<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <menu-settings :object="deviceSettings.settings"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object"/>
  </div>
</template>

<script>
  import MenuSettings
    from 'components/ui/rightbar/mobileMenuComponent/parts/MenuStyle';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      MenuSettings,
    },
    mixins: [responsiveness],
    data() {
      return {
        currentPanel: 'icon',
        selectSubMenu: false,
        selectMenuState: 'usual',
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
