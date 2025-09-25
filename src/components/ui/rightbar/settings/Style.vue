<template>
  <div>
    <div class="modal-sidebar__settings-item"
         style="padding-left: 0; padding-right: 0;">
      <div class="row d-flex">
        <div class="col-xs-9 d-flex align-items-center">
          <h3 class="settings__section__title">Force 100% height if smaller</h3>
        </div>
        <div class="col-xs-3 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input v-model="object.force" class="input-yes" type="checkbox" >
            <span/>
          </label>
        </div>
      </div>
    </div>
    <style-settings :object="object" :page-settings="true"/>
    <audio-settings :object="object"/>
  </div>
</template>

<script>
  import styleSettings from 'parts/Style';
  import audioSettings from 'parts/Audio';

  export default {
    components: {
      styleSettings,
      audioSettings,
    },
    computed: {
      object() {
        return this.$store.getters.pageStyle;
      },
    },
  };
</script>
