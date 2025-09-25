<template>
  <div
    class="sandwich-menu">
    <transition>
      <div
        v-if="!openSandwich"
        class="top-menu-btn"
        @click="openSandwich = true">
        <span class="top-menu_icon" />
      </div>
      <div v-if="openSandwich" class="sandwich-header">
        <div class="sandwich-header__left">
          <img class="logo" src="~assets/img/logo.png">
          <span class="title-site">Iskkra funnels</span>
          <span class="title-page">Mine page</span>
        </div>
        <div class="sandwich-header__center"/>
        <div class="sandwich-header__right">
          <button class="btn-share" @click="publish" />
          <button class="btn-preview" @click="previewMode(true)" />
          <button class="btn-save" @click="save">
            <span>SAVE</span>
          </button>
          <button class="btn-close" @click="openSandwich = false" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import publishModal from 'components/modals/Published';
  import {buildPagePreviewUrl} from 'utils/utils';

  export default {
    data() {
      return {
        openSandwich: false,
      };
    },
    computed: {
      ...mapGetters([
        'modalPublishedDontShow',
      ]),
    },
    methods: {
      ...mapActions([
        'setStatic',
      ]),
      previewMode(val) {
        window.open(buildPagePreviewUrl(), '_blank');
      },
      save() {
        this.$bus.$emit('savePage');
      },
      publish() {
        if (!this.modalPublishedDontShow) {
          this.$bus.$emit('switchModal', publishModal);
        } else {
          // TODO: PUBLISH
        }
      },
    },
  };
</script>
