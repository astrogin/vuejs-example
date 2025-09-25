<template>
  <div class="disable-resp-settings">
    <div class="box-library__add-style first">
      <button
        class="library__add-style"
        @click="disableTrigger">
        Disable
      </button>
    </div>
    <p class="note">
      <span class="text-red">Note:</span>
      If you disable, all settings will be reset.
    </p>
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
        'disableCustomSettings',
      ]),
      disableTrigger() {
        this.disableCustomSettings({
          device: this.selectedDevice,
          type: 'components',
          id: this.object.id,
        });
      },
    },
  };
</script>
