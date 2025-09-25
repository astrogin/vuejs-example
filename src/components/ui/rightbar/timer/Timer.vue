<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Mode</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.mode">
            <el-option value="" label="Date" />
            <el-option value="cookie" label="Cookie" />
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="object.mode != 'cookie'" class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-4 d-flex align-items-center">
          <h3 class="settings__section__title">Timezone</h3>
        </div>
        <div class="col-xs-8 d-flex align-items-center just-content-end">
          <select-with-tooltip
            v-model="object.timezone"
            @change="timezoneUpdate()">
            <el-option
              v-for="(timezone, index) in timezones"
              :value="timezone.ab"
              :key="index"
              :label="timezone.name" />
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="object.mode == 'cookie'" class="modal-sidebar__settings-item">
      <div class="row style-row">
        <div class="col-xs-4">
          <h3 class="settings__section__title">Duration</h3>
        </div>
        <div class="col-xs-8 d-flex align-items-center">
          <input-number-changer
            v-model.number="object.cookieHours"
            unit="hrs."
            class="input-width-border"
            @change="updateCookieTimer"/>
          <input-number-changer
            v-model.number="object.cookieMinutes"
            unit="min."
            class="input-width-border"
            @change="updateCookieTimer"/>
        </div>
      </div>
    </div>


    <div v-if="object.mode != 'cookie'" class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Date</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end mt10">
          <el-date-picker
            v-model="object.date"
            class="w100p"
            type="datetime"
            placeholder="Select date and time"/>
        </div>
      </div>
    </div>
    <div class="row style-row hidden">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div class="field_label">Redirect on Expiration</div>
        <select class="w100p">
          <option value="">No</option>
          <option value="yes">Yes</option>
        </select>
        <div class="field_label">Redirect Url</div>
        <input class="w100p" type="text">
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Show days</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.showDays"
              class="input-yes"
              type="checkbox">
            <span/>
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Show hours</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.showHours"
              class="input-yes"
              type="checkbox">
            <span/>
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Show minutes</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.showMinutes"
              class="input-yes"
              type="checkbox">
            <span/>
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Show seconds</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.showSeconds"
              class="input-yes"
              type="checkbox">
            <span/>
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Days label</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <input v-model="object.labels.days" type="text" placeholder="label">
        </div>
      </div>
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Hours label</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <input v-model="object.labels.hours" type="text" placeholder="label">
        </div>
      </div>
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Minutes label</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <input
            v-model="object.labels.minutes"
            type="text"
            placeholder="label">
        </div>
      </div>
      <div class="row d-flex">
        <div class="col-xs-7 d-flex align-items-center">
          <h3 class="settings__section__title">Seconds label</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center just-content-end">
          <input
            v-model="object.labels.seconds"
            type="text"
            placeholder="label">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {timezones} from 'utils/timezones';
  import draggable from 'vuedraggable';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      draggable,
      selectWithTooltip,
    },
    data() {
      return {
        timezones: timezones(),
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings.settings;
      },
    },
    methods: {
      timezoneUpdate() {
        if (this.object.timezone != 0) {
          let tz = this.timezones.filter((tz) => tz.ab == this.object.timezone);
          this.object.timeOffset = tz[0].offset;
        }
      },
      updateCookieTimer() {
        const pH = parseInt(this.object.cookieHours);
        const hours = pH ? pH : 0;

        const pM = parseInt(this.object.cookieMinutes);
        const minutes = pM ? pM : 0;

        const secondsAdd = (hours * 60 + minutes) * 60 * 1000;
        const timestamp = (new Date()).getTime();

        localStorage.setItem('timer_timestamp', (timestamp + secondsAdd));
      },
    },
  };
</script>
