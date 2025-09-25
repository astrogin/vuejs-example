<template>
  <div v-if="object" class="text-style ml-20 mr-20">
    <device-switcher />
    <div v-if="object && deviceSettings">
      <tabs-component first="Default" second="Hover"/>
      <div v-if="isFirstTab">
        <input
          v-model="deviceSettings['settings']['settings']['text']"
          class="modal-sidebar__settings-input text-in-btn"
          placeholder="Text in button">
        <text-settings :object="deviceSettings.settings.text"/>
      </div>
      <div v-if="!isFirstTab">
        <text-hover-settings :object="deviceSettings.settings.text.hover"/>
      </div>
      <div v-else />
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" class="pl-20 pr-20" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import textSettings from 'parts/Text';
  import textHoverSettings from 'parts/TextHover';
  import responsiveness from 'mixins/responsiveness';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      textSettings,
      textHoverSettings,
    },
    mixins: [responsiveness, tabMixins],
    props: {},
    data() {
      return {
        isActive: true,
        error: null,
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      ...mapActions(['updateGoogleFonts']),

      setTextAlign(value) {
        this.object.settings.text['text-align'] = value;
      },

      setTextDecoration(value) {
        if (this.object.settings.text['text-decoration'] === value) {
          this.object.settings.text['text-decoration'] = 'none';
        } else {
          this.object.settings.text['text-decoration'] = value;
        }
      },

      setTextStyle(value) {
        if (this.object.settings.text['font-italic'] === value) {
          this.object.settings.text['font-italic'] = false;
        } else {
          this.object.settings.text['font-italic'] = value;
        }
      },
    },
  };
</script>
