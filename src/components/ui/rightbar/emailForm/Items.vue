<template>
  <div>
    <screen-add v-show="isScreenAdd" :object="object"/>
    <screen-all v-show="isScreenAll" :object="object"/>
    <screen-customize v-if="isScreenCustomize" :item="itemToCustomize"/>
    <screen-button-action v-if="isScreenButtonAction" :item="itemToCustomize"/>
  </div>
</template>

<script>
  import screenAll from './partsItems/ScreenAll';
  import screenAdd from './partsItems/ScreenAdd';
  import screenCustomize from './partsItems/ScreenCustomize';
  import screenButtonAction from './partsItems/ScreenEditButtonAction';

  export default {
    components: {
      screenAll,
      screenAdd,
      screenCustomize,
      screenButtonAction,
    },
    data() {
      return {
        isAdding: false,
        isCustomize: false,
        isEditButtonAction: false,
        itemToCustomize: null,
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings;
      },
      isScreenAdd() {
        return this.isAdding && !this.isCustomize;
      },
      isScreenAll() {
        return !this.isAdding && !this.isCustomize;
      },
      isScreenCustomize() {
        return this.isCustomize && !this.isAdding && !this.isEditButtonAction;
      },
      isScreenButtonAction() {
        return this.isCustomize && !this.isAdding && this.isEditButtonAction;
      },
    },
  };
</script>
