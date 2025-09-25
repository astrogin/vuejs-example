<template>
  <div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 p0">
          <h3 class="settings__section__title">Video type</h3>
        </div>
        <div class="col-xs-6 p0">
          <!-- <div class="element-box-select w100p">
            <el-select v-model="object['type']">
              <el-option value="none" label="None"/>
              <el-option value="youtube" label="Youtube"/>
              <el-option value="vimeo" label="Vimeo"/>
              <el-option value="html5" label="Html 5"/>
              <el-option value="custom" label="Custom Embed"/>
            </el-select>
          </div> -->
          <select-with-tooltip v-model="object['type']">
            <el-option value="none" label="None"/>
            <el-option value="youtube" label="Youtube"/>
            <el-option value="vimeo" label="Vimeo"/>
            <el-option value="html5" label="Html 5"/>
            <el-option value="custom" label="Custom Embed"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="object['type'] === 'youtube'" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['youtube_url']"
              placeholder="Youtube url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-8 d-flex align-items-center">
            <h3 class="settings__section__title">Show controls</h3>
          </div>
          <div class="col-xs-4 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object['show_controls']"
                class="input-yes"
                type="checkbox">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Show title</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object['show_video_title']"
                class="input-yes"
                type="checkbox">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Ratio</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <div class="element-box-select w100p">
              <el-select v-model="object['video_ratio']">
                <el-option value="16-9" label="16:9"/>
                <el-option value="4-3" label="4:3"/>
                <el-option value="21-9" label="21:9"/>
              </el-select>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="object['type'] === 'vimeo'" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['vimeo_url']"
              placeholder="Vimeo url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Loop</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input v-model="object.loop" type="checkbox" class="input-yes">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Autoplay</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input v-model="object.autoplay" type="checkbox" class="input-yes">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Ratio</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <div class="element-box-select w100p">
              <el-select v-model="object['video_ratio']">
                <el-option value="16-9" label="16:9"/>
                <el-option value="4-3" label="4:3"/>
                <el-option value="21-9" label="21:9"/>
              </el-select>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="object['type'] === 'html5'" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['mp4_url']"
              placeholder="MP4 url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['webm_url']"
              placeholder="WEBM url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['ogg_url']"
              placeholder="OGG url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['poster_image_url']"
              placeholder="Poster image url"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Loop</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input v-model="object.loop" type="checkbox" class="input-yes">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Autoplay</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input v-model="object.autoplay" type="checkbox" class="input-yes">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-8 d-flex align-items-center">
            <h3 class="settings__section__title">Show controls</h3>
          </div>
          <div class="col-xs-4 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object['show_controls']"
                class="input-yes"
                type="checkbox">
              <span/>
            </label>
          </div>
        </div>
      </div>
    </div>
    <div v-if="object['type'] === 'custom'" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex mt10">
          <div class="col-xs-12">
            <p class="library__description w100p">
              Using your own embed code the video may not be responsive.
            </p>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <input
              v-model="object['embed_code']"
              placeholder="Embed code"
              class="modal-sidebar__settings-input">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings;
      },
    },
  };
</script>
