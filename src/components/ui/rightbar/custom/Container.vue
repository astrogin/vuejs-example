<template>
  <div>
    <div v-if="object">
      <background-settings :object="object"/>
      <hr>
      <padding-settings :object="object"/>
      <hr>
      <margin-settings :object="object"/>
      <hr>
      <border-settings :object="object"/>
      <hr>
      <shadow-settings :object="object"/>
      <hr>
      <wrapper-settings :object="object"/>
      <hr>
    </div>
  </div>
</template>


<script>
  import backgroundSettings from 'parts/BackgroundType';
  import borderSettings from 'parts/Border';
  import marginSettings from 'parts/Margin';
  import paddingSettings from 'parts/Padding';
  import shadowSettings from 'parts/BoxShadow';
  import wrapperSettings from 'parts/WrapperSettings';


  export default {
    components: {
      backgroundSettings,
      borderSettings,
      marginSettings,
      paddingSettings,
      shadowSettings,
      wrapperSettings,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings.wrapper;
      },
    },
  };
</script>
