<template>
  <div
    :id="'component_id-'+id"
    :style="inlineStyles">
    <div
      v-hide-text-preview
      v-if="carouselSettings.items.length === 0 && !isStatic"
      key="no-image"
      class="btn-widget-slideshow"
      @click="openSidebarAfterTime()">
      Select images
      <div>
        <b>For slider</b>
        <i class="btn-widget-slideshow_icon"/>
      </div>
    </div>

    <div
      v-slick="slickOptions"
      v-else
      key="image"
      :id="'carousel' + id"
      :style="[carouselStyles, carouselItemStyle]"
      class="carousel">
      <div
        v-for="(item, index) in carouselItems"
        :key="index">
        <img
          :src="item"
          :style="imageInlineStyle">
      </div>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import { mapActions, mapGetters } from 'vuex';
  import { getInlineStyles } from 'utils/utils';
  import responsiveness from 'mixins/responsiveness';
  import { slick, hideTextPreview } from 'utils/directives';
  import $ from 'jquery';

  export default Vue.extend({
    directives: { hideTextPreview, slick },
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
      min: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        canUpdate: true,
        timerId: 0,
      };
    },
    computed: {
      ...mapGetters([
        'toolsElement',
        'isStatic',
        'guidesState',
      ]),
      object() {
        return this.$store.state.grid.components[this.id];
      },
      carouselSettings() {
        return this.deviceSettingsRender.settings.settings;
      },
      inlineStyles() {
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      carouselItemStyle() {
        const bs = this.deviceSettingsRender.settings.style['box-shadow'];
        return {
          'box-shadow': `${bs.horizontal}px `
            + `${bs.vertical}px `
            + `${bs.blur}px`
            + `${bs.color}`,
        };
      },
      carouselStyles() {
        const s = this.object.settings.style.bullets;

        return {
          '--dots-position': `${s.top}px`,
          '--dots-size': `${s.size}px`,
          '--dots-type': `${s['border-radius']}%`,
          '--dots-distance': `${s.distance}px`,
          '--dots-on-color': s.on.color,
          '--dots-on-border-width': `${s.on['border-width']}px`,
          '--dots-on-border-color': s.on['border-color'],
          '--dots-off-color': s.off.color,
          '--dots-off-border-width': `${s.off['border-width']}px`,
          '--dots-off-border-color': s.off['border-color'],
        };
      },
      imageInlineStyle() {
        const stl = this.deviceSettingsRender.settings.style;

        return {
          'border-radius': `${stl['border-radius']}px`,
          'border-width': `${stl['border-width']}px`,
          'border-color': stl['border-color'],
          'border-style': stl['border-style'],
          'max-width': '100%',
        };
      },
      slickOptions() {
        const s = this.object.settings.settings;

        const stl = {
          vm: this,
          id: `#carousel${this.id}`,
          arrows: false,
          static: this.isStatic,
          dotsClass: 'slick-dots carousel-dots',
          autoplay: s.autoplay,
          autoplaySpeed: s['autoplay-pause'] * 1000,
          dots: s['show-bullets'],
          pauseOnHover: s['stop-on-hover'],
          speed: 0,
          useCSS: false,
          useTransform: false,
          swipe: false,
          draggable: false,
        };

        return stl;
      },
      carouselItems() {
        return this.carouselSettings.items.slice().reverse();
      },
    },
    watch: {
      object: {
        handler(oldO, newO) {
          $(`#carousel${this.id}`)
            .data('anim', newO.settings.settings.transition);
          const vm = this;
          this.canUpdate = false;
          clearTimeout(this.timerId);
          this.timerId = setTimeout(() => {
            vm.canUpdate = true;
          }, 1000);
        },
        deep: true,
      },
    },
    methods: {
      ...mapActions([
        'openSidebar',
      ]),
      openSidebarAfterTime() {
        if (this.guidesState === 'free' || this.guidesState === 'component') {
          setTimeout(() => {
            this.openSidebar({
              section: this.toolsElement.object.name,
              tab: 'image',
            });
          }, 100);
        }
      },
    },
  });
</script>
