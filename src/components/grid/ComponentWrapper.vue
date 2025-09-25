<template>
  <div
    :id="id"
    :class="isSelected" class="b-component-wr"
    @click.prevent="selectElement">
    <div v-if="!isStatic" class="b-component-wrapper__controls">
      <div class="b-component-wrapper__btn js-component-dragger move-cursor">
        <img src="~assets/icons/dnd.svg">
      </div>
    </div>
    <div
      :class="mouseHoverClass"
      :reactive-mark="animSetMarkForReactive"
      :style="wrapperStyle"
      class="b-component-wrapper">
      <component v-bind:is="data.name" :id="id" :min="min"/>
    </div>
  </div>
</template>

<script>

  import {
    number,
    textComponent,
    headline,
    imageSelector,
    divider,
    videoComponent,
    iconSelector,
    social,
    timer,
    custom,
    menuComponent,
    mobileMenuComponent,
    buttonComponent,
    bullets,
    slideshow,
    emailForm,
    fb,
  } from 'components/widgets/';

  import { mapActions } from 'vuex';
  import { getInlineStyles } from 'utils/utils';
  import { animations } from 'mixins/animations';
  import { tools } from 'mixins/tools';
  import responsiveness from 'mixins/responsiveness';


  export default {
    name: 'componentWrapper',
    components: {
      number,
      textComponent,
      headline,
      imageSelector,
      divider,
      videoComponent,
      iconSelector,
      social,
      timer,
      custom,
      menuComponent,
      mobileMenuComponent,
      buttonComponent,
      bullets,
      slideshow,
      emailForm,
      fb,
      responsiveness,
    },
    mixins: [animations, tools, responsiveness],
    props: {
      componentIndex: {
        type: null,
        default: null,
      },
      colId: {
        type: null,
        default: null,
      },
      id: {
        type: null,
        default: null,
      },
      data: {
        type: null,
        default: null,
      },
      settings: {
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
        settingsConfig: {},
        elType: 'component',
      };
    },
    computed: {
      wrapperStyle() {
        return getInlineStyles(this.deviceSettingsRender.settings.wrapper);
      },
      object() {
        return this.$store.state.grid.components[this.id];
      },
    },
    methods: {
      ...mapActions([
        'copyComponent',
        'removeComponent',
      ]),
    },
  };
</script>
