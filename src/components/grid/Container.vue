<template>
  <div
    :class="[mouseHoverClass, visibility, isSelected]"
    :id="id"
    :reactive-mark="animSetMarkForReactive"
    :style="sectionZIndex"
    class="b-container-wr"
    @click="selectElement">
    <div v-if="!isStatic" class="b-container__controls right">
      <div
        class="b-container__btn"
        @click="moveContainerDown({containerId: id, containerIndex: index})">
        <font-awesome-icon :icon="['far', 'long-arrow-alt-down']" />
      </div>
      <div
        class="b-container__btn"
        @click="moveContainerUp({containerId: id, containerIndex: index})">
        <font-awesome-icon :icon="['far', 'long-arrow-alt-up']" />
      </div>
    </div>
    <div
      :class="mainClass"
      :style="inlineStyles"
      class="b-container text-center">
      <div class="b-container__items">
        <transition-group
          v-if="!settings.slideshow.enable" name="flip-list" tag="div">
          <row
            v-for="(item, rowIndex) in rows"
            :id="item.id"
            :container-id="id"
            :container-index="index"
            :row-index="rowIndex"
            :settings="item.settings"
            :data="item"
            :key="item.id"/>
        </transition-group>
        <transition-group v-else name="flip-list" tag="div">
          <div
            v-slick="slickOptions"
            :key="'slideshow_container' + id"
            :id="'carousel' + id"
            :style="carouselStyles"
            class="carousel">
            <row
              v-for="(item, rowIndex) in rows"
              :id="item.id"
              :container-id="id"
              :container-index="index"
              :row-index="rowIndex"
              :settings="item.settings"
              :data="item"
              :key="item.id"
              :style="carouselStyle"/>
          </div>
        </transition-group>
      </div>
    </div>

    <a
      v-if="!isStatic"
      class="btn-add-object container-add"
      @click="addContainerTrigger">
      <i class="material-icons">add</i>
    </a>

  </div>
</template>

<script>
  import { getInlineStyles } from 'utils/utils';
  import containerType from 'components/forms/ContainerType';
  import row from 'components/grid/Row';
  import draggable from 'vuedraggable';
  import { mapGetters, mapActions } from 'vuex';
  import _map from 'lodash.map';
  import _merge from 'lodash.merge';
  import { animations } from 'mixins/animations';
  import { tools } from 'mixins/tools';
  import { slick } from 'utils/directives';

  export default {
    name: 'container',
    directives: { slick },
    components: {
      row,
      draggable,
    },
    mixins: [animations, tools],
    props: {
      id: {
        type: null,
        default: null,
      },
      index: {
        type: null,
        default: null,
      },
      settings: {
        type: null,
        default: null,
      },
      data: {
        type: null,
        default: null,
      },
      type: {
        type: String,
        default: 'normal',
      },
    },
    data() {
      return {
        dragging: false,
        elType: 'container',
        canUpdate: true,
        timerId: 0,
        zIndex: 999,
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
      ]),
      inlineStyles() {
        return _merge(getInlineStyles(this.settings), this.stickyStyle);
      },
      sectionZIndex() {
        return `z-index:${this.zIndex}`;
      },
      rows: {
        get() {
          return this.$store.getters.nRows(this.id);
        },
        set(object) {
          this.updateRowsList({ list: _map(object, 'id'), containerId: this.id });
        },
      },
      mainClass() {
        return this.type === 'boxed' ? 'container' : 'container-fluid';
      },
      stickyStyle() {
        if (!this.settings.sticky || !this.isStatic) {
          return {};
        }

        return {
          position: 'fixed',
          width: '100%',
          zIndex: this.settings.stickyZIndex,
          marginTop: '0px',
          marginBottom: '0px',
          bottom: (this.settings.stickyPosition === 'bottom')
            ? `${this.settings.stickyMargin}px` : '',
          top: (this.settings.stickyPosition === 'top')
            ? `${this.settings.stickyMargin}px` : '',
        };
      },
      slickOptions() {
        const s = this.settings.slideshow;

        // !!!Need to update slick directive!!!!
        // const upd = this.canUpdate;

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
      carouselStyles() {
        const s = this.slideshow.bullets;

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
      visibility() {
        return this.isStatic ? this.settings.visibility : '';
      },
      slideshow() {
        return this.settings.slideshow;
      },
    },
    watch: {
      slideshow: {
        handler(oldO, newO) {
          window.$(`#carousel${this.id}`)
            .data('anim', newO.transition);
          const vm = this;
          this.canUpdate = false;
          clearTimeout(this.timerId);
          this.timerId = setTimeout(() => {
            vm.$set(vm, 'canUpdate', true);
          }, 1000);
        },
        deep: true,
      },
    },
    mounted() {
      const vm = this;
      vm.$bus.$on('raiseMenuContainer', (contId) => {
        if (vm.id === parseInt(contId, 10)) {
          vm.zIndex = 1001;
        }
      });
      vm.$bus.$on('resetContainersRaise', () => {
        if (vm.zIndex !== 999) {
          vm.zIndex = 999;
        }
      });
    },
    methods: {
      ...mapActions([
        'addRow',
        'removeContainer',
        'copyContainer',
        'moveContainerUp',
        'moveContainerDown',
        'updateRowsList',
        'addContainer',
        'updateContainersList',
        'copyRow',
      ]),
      addContainerTrigger() {
        this.$bus.$emit('switchModal', containerType, {
          containerIndex: this.index,
        }, {
          title: 'Add container',
        });
      },
    },
  };
</script>

<style type="text/css">
  .flip-list-move {
    transition: transform 0.4s;
  }
</style>
