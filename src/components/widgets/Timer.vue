<template>
  <div>
    <div v-hide-text-preview v-if="(object.settings.settings.date == ''
           || object.settings.settings.date == undefined)
         && object.settings.settings.mode !== 'cookie'"
         class="btn-widget-img"
         @click="openSettings">
      Select
      <div>
        <b>Date</b>
        <i class="btn-widget-img_icon"/>
      </div>
    </div>
    <ul
      v-hide-text-preview="'timer-wrap'"
      v-else
      :style="timerStyles"
      class="countdown">
      <li v-if="object.settings.settings.showDays && days > 0">
        <div :style="numberStyle" class="cd-num">{{ days | two_digits }}</div>
        <div :style="labelStyle" class="cd-lbl">
          {{object.settings.settings.labels.days}}
        </div>
      </li>

      <li
        v-if="object.settings.settings.showDays && days > 0"
        :style="separatorStyle"
        class="cd-sep"/>

      <li v-if="object.settings.settings.showHours">
        <div :style="numberStyle" class="cd-num">{{ hours | two_digits }}</div>
        <div :style="labelStyle" class="cd-lbl">
          {{object.settings.settings.labels.hours}}
        </div>
      </li>

      <li v-if="object.settings.settings.showHours"
          :style="separatorStyle" class="cd-sep">
        <template v-if="object.settings.settings.divider">:</template>
      </li>

      <li v-if="object.settings.settings.showMinutes">
        <div :style="numberStyle" class="cd-num">{{minutes | two_digits}}</div>
        <div :style="labelStyle" class="cd-lbl">
          {{object.settings.settings.labels.minutes}}
        </div>
      </li>

      <li v-if="object.settings.settings.showMinutes"
          :style="separatorStyle" class="cd-sep">
        <template v-if="object.settings.settings.divider">:</template>
      </li>

      <li v-if="object.settings.settings.showSeconds">
        <div :style="numberStyle" class="cd-num">{{seconds | two_digits}}</div>
        <div :style="labelStyle" class="cd-lbl">
          {{object.settings.settings.labels.seconds}}
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
  import Vue from 'vue';
  import _isNaN from 'lodash.isnan';
  import { mapGetters, mapActions } from 'vuex';
  import { getColumnByComponentId } from 'utils/store-helper';
  import { getInlineStyles } from 'utils/utils';
  import RENDER_ELEMENTS from 'render/render-elements';
  import responsiveness from 'mixins/responsiveness';
  import { hideTextPreview } from 'utils/directives';

  const timerRender = RENDER_ELEMENTS.timer;

  export default Vue.extend({
    directives: { hideTextPreview },
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        now: 0,
        timerId: 0,
      };
    },
    computed: {
      ...mapGetters([
        'toolsElement',
        'guidesState',
      ]),
      date() {
        if (this.object.settings.settings.mode === 'cookie') {
          const pH = parseInt(this.cookieData.hours, 10);
          const hours = pH || 0;

          const pM = parseInt(this.cookieData.minutes, 10);
          const minutes = pM || 0;

          const secondsAdd = (hours * 60 + minutes) * 60 * 1000;
          const timestamp = (new Date()).getTime();

          if (_isNaN(localStorage.getItem('timer_timestamp'))
            || timestamp > localStorage.getItem('timer_timestamp')) {
              localStorage.setItem('timer_timestamp', (timestamp + secondsAdd));
            }

          const date = new Date(
            parseInt(localStorage.getItem('timer_timestamp'), 10),
          );
          return Math.trunc(date.getTime() / 1000);
        }
        return Math.trunc(
          Date.parse(this.object.settings.settings.date) / 1000,
        );
      },
      object() {
        return this.$store.state.grid.components[this.id];
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      timerStyles() {
        return timerRender.timerStyles(this.deviceSettingsRender.settings);
      },
      inlineStyles() {
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      seconds() {
        const seconds = (this.date - this.now) % 60;
        return seconds < 0 ? 0 : seconds;
      },
      minutes() {
        const minutes = Math.trunc((this.date - this.now) / 60) % 60;
        return minutes < 0 ? 0 : minutes;
      },
      hours() {
        const hours = Math.trunc((this.date - this.now) / 60 / 60) % 24;
        return hours < 0 ? 0 : hours;
      },
      days() {
        const days = Math.trunc((this.date - this.now) / 60 / 60 / 24);
        return days < 0 ? 0 : days;
      },
      cookieData() {
        return {
          hours: this.object.settings.settings.cookieHours,
          minutes: this.object.settings.settings.cookieMinutes,
        };
      },
      numberStyle() {
        return [
          timerRender.textStyle(
            this.deviceSettingsRender.settings.style.numbers,
          ),
          this.itemStyle,
        ];
      },
      labelStyle() {
        return [
          timerRender.textStyle(
            this.deviceSettingsRender.settings.style.labels,
          ),
          this.itemStyle,
          { 'margin-top': `${this.object.settings.style.vdistance}px` },
        ];
      },
      itemStyle() {
        return timerRender.itemStyle(this.deviceSettingsRender.settings);
      },
      separatorStyle() {
        return [
          timerRender.textStyle(
            this.deviceSettingsRender.settings.style.numbers,
          ),
          timerRender.separatorStyle(this.object.settings),
          {
            'text-align': 'center !important',
            padding: `${this.deviceSettingsRender.settings.style.vpadding
            }px ${this.deviceSettingsRender.settings.style.hpadding}px`,
          },
        ];
      },
    },
    watch: {
      cookieData(newValue) {
        const pH = parseInt(newValue.hours, 10);
        const hours = pH || 0;

        const pM = parseInt(newValue.minutes, 10);
        const minutes = pM || 0;

        const secondsAdd = (hours * 60 + minutes) * 60 * 1000;

        const timestamp = this.currentDate().getTime();

        localStorage.setItem('timer_timestamp', (timestamp + secondsAdd));
      },
    },
    created() {
      this.updateNow();
      this.timerId = setInterval(this.updateNow, 1000);
    },
    methods: {
      ...mapActions([
        'openSidebar',
      ]),
      currentDate() {
        const { settings } = this.object.settings;

        const date = new Date();
        if (settings.mode === 'cookie') {
          return date;
        }
        const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
        return new Date(utc + (3600000 * parseInt(settings.timeOffset, 10)));
      },
      updateNow() {
        try {
          this.now = Math.trunc(this.currentDate().getTime() / 1000);
        } catch (error) {
          clearInterval(this.timerId);
        }
      },
      openSettings() {
        if (this.guidesState === 'free' || this.guidesState === 'component') {
          setTimeout(() => {
            this.openSidebar({
              section: this.toolsElement.object.name,
              tab: 'timer',
            });
          }, 100);
        }
      },
    },
  });
</script>
