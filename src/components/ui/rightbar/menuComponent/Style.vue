<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <tabs-component first="Navigation" second="Sub-navigation"/>
      <div v-if="isFirstTab">
        <menu-style-settings :object="deviceSettings.settings"/>
      </div>
      <div v-if="!isFirstTab">
        <sub-menu-style-settings :object="deviceSettings.settings"/>
      </div>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object"/>
  </div>

</template>

<script>
  import responsiveness from 'mixins/responsiveness';
  import tabMixins from 'mixins/tabs';
  import menuStyleSettings from './parts/MenuStyle';
  import subMenuStyleSettings from './parts/SubMenuStyle';

  export default {
    components: {
      menuStyleSettings,
      subMenuStyleSettings,
    },
    mixins: [responsiveness, tabMixins],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
      selectSubMenu() {
        return this.object.settings.settings.subMenu.selected;
      },
      selectMenuState() {
        return this.object.settings.settings.menuState;
      },
    },
    methods: {
      currentTextAlign(value) {
        return this.deviceSettings.settings['text-align'] === value ? 'current' : '';
      },
    },
  };
</script>
