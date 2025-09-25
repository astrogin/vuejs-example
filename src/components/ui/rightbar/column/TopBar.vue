<template>
  <div v-if="object">
    <p class="modal-sidebar__title">
      <b>Column</b>
      <span v-if="selectedItem =='Style'">Settings</span>
      <span v-else>{{selectedItem}}</span>
    </p>
  </div>
</template>


<script>
  import {mapGetters} from 'vuex';
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
    computed: {
      ...mapGetters([
        'currentColumn',
      ]),
      object() {
        return this.currentColumn;
      },
    },
  };
</script>
