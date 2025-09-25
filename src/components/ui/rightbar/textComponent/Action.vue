<template>
  <div>
    <div v-if="object">
      <action-settings :object="object.settings"/>
    </div>
  </div>
</template>

<script>
  import actionSettings from 'parts/Action';

  export default {
    components: {
      actionSettings,
    },
    data() {
      return {
        actionType: '',
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
