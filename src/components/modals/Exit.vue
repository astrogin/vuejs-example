<template>
  <div class="box-modal-exit">
    <div class="b-settings">
      <div class="modal__btn-close" @click="cancelTrigger">
        <span class="icons8-delete-2" />
      </div>
      <div slot="modal-body" class="modal-body">
        <p class="box-modal-exit__message">
          Save changes to this page before closing?
        </p>
        <div class="box-modal-exit__buttons">
          <button class="box-modal-exit__button active" @click="save">Save</button>
          <button class="box-modal-exit__button" @click="exit">Don't save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    methods: {
      save() {
        this.$bus.$emit('savePage', ()=>this.exit());
      },
      exit() {
        window.hasUnsavedChanges = false;
        window.location = localStorage.getItem('exitUrl');
      },
      cancelTrigger() {
        this.$emit('out');
      },
    },
  };
</script>
