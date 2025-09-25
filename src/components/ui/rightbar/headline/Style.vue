<template>
  <div v-if="object">
    <text-settings :object="object.settings"/>
    <hr>
    <padding-settings :object="object.settings"/>
    <hr>
    <margin-settings :object="object.settings"/>
    <hr>
    <other-settings :object="object.settings"/>
    <hr>
  </div>
</template>

<script>
  import otherSettings from 'parts/Other';
  import textSettings from 'parts/Text';
  import marginSettings from 'parts/Margin';
  import paddingSettings from 'parts/Padding';

  export default {
    components: {
      otherSettings,
      textSettings,
      marginSettings,
      paddingSettings,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
