<template>
  <el-collapse>
    <el-collapse-item title="Audio" name="1">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-12">
            <h3 class="settings__section__title">
              Exit sound (if user leave the page)
            </h3>
          </div>
        </div>
        <div class="row d-flex align-items-center">
          <div class="col-xs-7 d-flex align-items-center">
            <select-with-tooltip v-model="object.exitSound">
              <el-option
                v-for="(audio, index) in allSounds"
                :value="audio.source"
                :label="audio.name"
                :key="index"/>
            </select-with-tooltip>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <font-awesome-layers class="icon-play-container" @click="playSound">
              <font-awesome-icon icon="circle"/>
              <font-awesome-icon icon="play" class="icon-play"/>
            </font-awesome-layers>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item" style="display: none;">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <h3 class="settings__section__title">Autoplay Sounds</h3>
          </div>
        </div>
        <div class="row d-flex align-items-center">
          <div class="col-xs-12">
            <p class="library__description">
              <strong>NOTE</strong>:
              Mobile Devices don't allow audio tracks to be autoplayed so
              they will only work on Desktop Devices.
            </p>
          </div>
        </div>
        <div class="row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <div
              class="modal-sidebar__settings-save-in-library"
              style="margin: 10px"
              @click="addAudio">
              <font-awesome-layers class="plus-container">
                <font-awesome-icon icon="circle"/>
                <font-awesome-icon icon="plus" class="plus" />
              </font-awesome-layers>
              <span>Add audio track</span>
            </div>
          </div>
        </div>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import {AUDIO_CONFIG} from 'config/widgets/audio.js';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        allSounds: AUDIO_CONFIG.allSounds,
        currentAudio: null,
      };
    },
    methods: {
      playSound() {
        const e = this.object.exitSound;
        if (e === '') return; // Not allow to play 'none' sounds

        // Pause sound if played
        if (this.currentAudio !== null) {
          this.currentAudio.pause();
        }

        // Play sound
        this.currentAudio = new Audio(e);
        this.currentAudio.play();
      },
      addAudio() {

      },
    },
  };
</script>
