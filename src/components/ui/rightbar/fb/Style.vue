<template>
  <div v-if="object">
    <template>
      <div class="section-slideshow">
        <div class="modal-sidebar__settings-item">
          <input
            v-model="object.settings.url"
            class="modal-sidebar__settings-input"
            placeholder="Website url">
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Num post</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object.settings.num_posts"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Style</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object.settings.scheme">
                <el-option
                  v-for="(scheme, index) in object.settings.schemes"
                  :value="strtolower(scheme)"
                  :key="index"
                  :label="scheme" />
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="library__description w100p">
            For more information about the settings above please refer to the
            official
            <a
              href="https://developers.facebook.com/docs/plugins/comments/"
              target="_blank"
              class="light_orange ">Facebook docs</a>.
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      setTextAlign(value) {
        this.object.settings['text-align'] = value;
      },
      strtolower(value) {
        if (value !== '') {
          return value.toLowerCase();
        }
      },
    },
  };
</script>
