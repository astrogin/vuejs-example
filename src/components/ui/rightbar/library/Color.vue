<template>
  <div class="library">
    <screen-start v-show="showStartingScreen"/>
    <screen-all v-show="showLibrariesScreen"/>
    <screen-add v-show="showAddScreen"/>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';

  import screenAdd from './color/Add';
  import screenAll from './color/All';
  import screenStart from './color/Start';

  export default {
    components: {
      screenAdd,
      screenAll,
      screenStart,
    },
    data() {
      return {
        isAddingColor: false,
      };
    },
    computed: {
      ...mapGetters([
        'colorLibrariesCount',
      ]),
      showLibrariesScreen() {
        return this.colorLibrariesCount > 0 && !this.isAddingColor;
      },
      showAddScreen() {
        return this.isAddingColor;
      },
      showStartingScreen() {
        return !this.showLibrariesScreen && !this.showAddScreen;
      },
    },
  };
</script>

