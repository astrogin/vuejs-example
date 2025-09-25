<template>
  <div>
    <device-switcher v-if="!deviceSettings"/>
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <div v-if="object.settings.src">
        <div class="choose-image">
          <div class="row d-flex align-items-center">
            <div class="col-xs-7">
              <h3 class="settings__section__title">Image</h3>
            </div>
            <div class="col-xs-5 d-flex just-content-end align-items-center">
              <i class="icon-update" @click="uploadImageTrigger()"/>
              <i class="icon-close" @click="removeImage()"/>
            </div>
          </div>
          <div class="row">
            <div class="col">
              <img :src="object.settings.src">
            </div>
          </div>
        </div>
      </div>
      <div v-else class="row">
        <div class="col-xs-12">
          <div class="bnt-upload w100p" @click="uploadImageTrigger()">
            <i class="bnt-upload__icon" />
            <span>Add image</span>
          </div>
        </div>
      </div>
      <device-switcher />
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="deviceSettings.settings.width"
              :max="100"
              :min="0"
              class="input-width-border with-select"/>
            <div class="element-box-select">
              <el-select v-model="deviceSettings.settings['width-type']">
                <el-option value="px"/>
                <el-option value="%"/>
              </el-select>
            </div>
          </div>
        </div>
      </div>
      <part-radius :object="deviceSettings.settings"/>
      <part-border :object="deviceSettings.settings"/>
      <part-shadow :object="deviceSettings.settings"/>
      <part-transparency :object="deviceSettings.settings"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import uploadImage from 'components/modals/UploadImage';
  import partBorder from 'parts/Border';
  import partShadow from 'parts/BoxShadow';
  import partTransparency from 'parts/Transparency';
  import partRadius from 'parts/Radius';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      partBorder,
      partShadow,
      partTransparency,
      partRadius,
    },
    mixins: [responsiveness],
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      currentTextAlign(value) {
        return this.deviceSettings.settings['text-align'] === value ? 'current' : '';
      },
      setTextAlign(value) {
        this.deviceSettings.settings['text-align'] = value;
      },
      uploadImageTrigger() {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: 'src',
          object: this.object.settings,
        }, {
          title: 'Add image',
          large: true,
        });
      },
      removeImage() {
        this.object.settings.src = '';
      },
    },
  };
</script>
