<template>
  <div class="box-modal-published">
    <div class="b-settings">
      <div class="modal__btn-close" @click="cancelTrigger">
        <span class="icons8-delete-2" />
      </div>
      <div slot="modal-header" class="modal-header">
        <h1 class="box-modal-published__title">
          the page will be published <b>via igloo</b>
        </h1>
      </div>
      <div slot="modal-body" class="modal-body modal-body-publish">
        <div class="box-modal-published___description">
          <div>You can change the way of a publishing</div>
          <div>
            and connect your e-mai in
            <b @click="openSettings">General Settings.</b>
          </div>
        </div>
        <button class="btn-published">Publish page</button>
        <div
          class="d-flex align-items-center pointer"
          @click="toggleDontShowPublish">
          <label class="checkbox-label">
            <input
              :checked="modalPublishedDontShow" type="checkbox" class="input-yes">
            <span @click="toggleDontShowPublish"/>
          </label>
          <span class="box-question">Don’t show again</span>
        </div>
      </div>
    </div>
  </div>

</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import clickaway from 'element-ui/src/utils/clickoutside';

  export default {
    directives: {
      clickaway,
    },
    computed: {
      ...mapGetters([
        'modalPublishedDontShow',
      ]),
    },
    methods: {
      ...mapActions([
        'toggleDontShowPublish',
        'openSidebar',
      ]),
      clickaway() {
        this.cancelTrigger();
      },
      cancelTrigger() {
        this.$emit('out');
      },
      openSettings() {
        this.openSidebar({section: 'settings', tab: 'style'});
        this.cancelTrigger();
      },
    },
  };
</script>
