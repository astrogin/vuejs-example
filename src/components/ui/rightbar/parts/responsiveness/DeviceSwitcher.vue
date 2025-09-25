<template>
  <div class="modal-sidebar__settings-item">
    <div class="settings__section__choose-device embded">
      <div
        :class="{'device-active': selectedDevice === 'desktop'}"
        class="device"
        @click="switchDevice('desktop')">
        <div class="device__img device__img-desktop"/>
      </div>
      <div
        :class="{'device-active': selectedDevice === 'tablet'}"
        class="device"
        @click="switchDevice('tablet')">
        <div class="device__img device__img-tablet"/>
      </div>
      <div
        :class="{'device-active': selectedDevice === 'mobile'}"
        class="device"
        @click="switchDevice('mobile')">
        <div class="device__img device__img-mobile"/>
      </div>
    </div>
  </div>
</template>

<script>
  import { mapActions, mapGetters } from 'vuex';
  import { DEFAULT_RESOLUTIONS } from 'config/responsive';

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
        'setSelectedDevice',
        'updateResolution',
      ]),
      switchDevice(deviceType) {
        this.setSelectedDevice(deviceType);
        this.updateResolution(DEFAULT_RESOLUTIONS[deviceType]);
      },
    },
  };
</script>
