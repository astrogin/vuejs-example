<template>
  <div>
    <p class="library__description">
      Would you like to enable custom settings for
      <b class="library__description__selection">
        {{ selectedDevice }}
      </b>
      devices?
    </p>
    <button
      class="library__add-library"
      @click="enableCustomSettingsTrigger">
      Enable
    </button>
  </div>
</template>

<script>
  import { mapGetters, mapActions } from 'vuex';

  export default {
    props: {
      object: {
        type: Object,
        default() {
          return {};
        },
      },
    },
    computed: {
      ...mapGetters([
        'selectedDevice',
      ]),
    },
    methods: {
      ...mapActions([
        'enableCustomSettings',
      ]),
      enableCustomSettingsTrigger() {
        this.enableCustomSettings({
          device: this.selectedDevice,
          type: 'components',
          id: this.object.id,
        });
      },
    },
  };
</script>
