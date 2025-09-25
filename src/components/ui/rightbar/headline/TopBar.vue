<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Headline</b>
      <span v-if="selectedItem =='Text'">Text Style</span>
      <span v-else>{{selectedItem}}</span>
    </p>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
  };
</script>
