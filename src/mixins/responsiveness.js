import { mapGetters } from 'vuex';
import deviceSwitcher from 'parts/responsiveness/DeviceSwitcher';
import customSettingsDialog from 'parts/responsiveness/EnableSettingsDialog';
import disableSettingsDialog from 'parts/responsiveness/DisableSettingsDialog';

export default {
  components: {
    deviceSwitcher,
    customSettingsDialog,
    disableSettingsDialog,
  },
  computed: {
    ...mapGetters([
      'selectedDevice',
      'customSettings',
      'currentComponent',
    ]),
    deviceSettings() {
      const device = this.selectedDevice;

      return device === 'desktop'
        ? this.object
        : this.customSettings(device, 'components', this.object.id);
    },
    deviceSettingsRender() {
      return this.deviceSettings ? this.deviceSettings : this.object;
    },
    disableable() {
      return this.deviceSettings && this.selectedDevice !== 'desktop';
    },
  },
};
