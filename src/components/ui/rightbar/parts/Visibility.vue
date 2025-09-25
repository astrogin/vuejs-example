<template>
  <div class="modal-sidebar__settings-item">
    <h3 class="settings__section__title">Show on devices</h3>
    <div class="settings__section__choose-device">
      <div
        :class="{'device-active': isVisible('desktop')}"
        class="device"
        @click="toggle('desktop')">
        <div class="device__img device__img-desktop"/>
        <span class="device__title">Desktop</span>
        <label class="checkbox-label">
          <input
            :checked="isVisible('desktop')"
            type="checkbox"
            class="input-yes"
            @click.prevent="toggle('desktop')">
          <span />
        </label>
      </div>
      <div
        :class="{'device-active': isVisible('tablet')}"
        class="device"
        @click="toggle('tablet')">
        <div class="device__img device__img-tablet"/>
        <span class="device__title">Tablet</span>
        <label class="checkbox-label">
          <input
            :checked="isVisible('tablet')"
            type="checkbox"
            class="input-yes"
            @click.prevent="toggle('tablet')">
          <span />
        </label>
      </div>
      <div
        :class="{'device-active': isVisible('mobile')}"
        class="device"
        @click="toggle('mobile')">
        <div class="device__img device__img-mobile"/>
        <span class="device__title">Mobile</span>
        <label class="checkbox-label">
          <input
            :checked="isVisible('mobile')"
            type="checkbox"
            class="input-yes"
            @click.prevent="toggle('mobile')">
          <span />
        </label>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      object: {
        type: Object,
        default() {
          return {};
        },
      },
    },
    data() {
      return {
        desktop: true,
        tablet: true,
        mobile: true,
      };
    },
    computed: {
      value() {
        return false;
      },
    },
    methods: {
      isVisible(value) {
        return this[value];
      },
      toggle(value) {
        this[value] = !this[value];
      },
    },
  };
</script>
