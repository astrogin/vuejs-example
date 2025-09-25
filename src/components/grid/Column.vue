<template>
  <div
    :class="[mouseHoverClass, isSelected]"
    :reactive-mark="animSetMarkForReactive"
    class="b-column-wr"
    style="/* z-index: 1000 */"
    @click.prevent="selectElement">
    <div :style="inlineStyles" :data-id="id" class="b-column">
      <div class="b-row__items">
        <draggable
          v-model="components"
          :options="{
            group:{name: 'components', put: ['componentsList', 'components']},
            handle: '.js-component-dragger',
            ghostClass: 'sortable-ghost',
            animation: 0
          }"
          @start="dragging=true"
          @end="dragging=false;min=false"
          @choose="min=true">
          <transition-group
            v-bind:class="{
              'b-draggable__area': true,
              'drop-here': !components.length
            }"
            tag="div"
          >
            <!-- <transition-group
              mode="out-in"
              enter-active-class="animated fadeIn"
              leave-active-class="animated fadeOut"
              tag="div"
              class="b-draggable__area"> -->

            <div
              v-for="(item, componentIndex) in components"
              :key="'cwr'+item.id"
              class="cwr">
              <div
                :id="'toolbarContainer' + item.id"
                :key="'ftb' + item.id"
                class="cwr-toolbar"/>
              <component-wrapper
                :min="min"
                :col-id="id"
                :id="item.id"
                :data="item"
                :component-index="componentIndex"
                :settings="item.settings"
                :key="item.id"/>
            </div>
          </transition-group>
        </draggable>
      </div>

    </div>
  </div>
</template>

<script>
  import componentWrapper from 'components/grid/ComponentWrapper';
  import draggable from 'vuedraggable';
  import { mapActions } from 'vuex';
  import _map from 'lodash.map';
  import { getInlineStyles } from 'utils/utils';
  import { animations } from 'mixins/animations';
  import { tools } from 'mixins/tools';

  export default {
    name: 'column',
    components: {
      componentWrapper,
      draggable,
    },
    mixins: [animations, tools],
    props: {
      id: {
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
    },
    data() {
      return {
        elType: 'column',
        dragging: false,
        min: false,
      };
    },
    computed: {
      inlineStyles() {
        return getInlineStyles(this.settings);
      },
      components: {
        get() {
          return this.$store.getters.nComponents(this.id);
        },
        set(object) {
          this.updateComponentsList({
            list: _map(object, 'id'),
            columnId: this.id,
          });
        },
      },
    },
    methods: {
      ...mapActions([
        'removeRow',
        'updateComponentsList',
      ]),
    },
  };
</script>
