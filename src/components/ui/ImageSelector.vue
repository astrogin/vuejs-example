<template>
  <modal :show="showCustomModal" title="Large Modal" large>
    <div slot="modal-body" class="modal-body">
      sdfsdf
    </div>
  </modal>
</template>


<script>
  import modal from 'vue-strap/src/Modal';

  export default {
    components: {
      modal,
    },
    data() {
      return {
        showCustomModal: true,
      };
    },
    created() {
      this.showCustomModal = true;
    },
  };
</script>
<style>
  .modal {
    transition: none !important;
  }
  .modal.in {
    background-color: transparent !important;
  }
</style>
