<template>
  <div v-if="object" class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Number</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input
            v-model="object['number']"
            type="number"
            placeholder="Number"
            class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Duration</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input-number-changer
            v-model.number="object['duration']"
            :max="10"
            :min="1"
            unit="sec."
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Decimals</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input-number-changer
            v-model.number="object['decimals']"
            :max="4"
            :min="1"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8">
          <h3 class="settings__section__title">Separator</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center">
          <div class="element-box-select">
            <el-select v-model="object['separator']">
              <el-option value="/"/>
              <el-option value="."/>
              <el-option value=","/>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8">
          <h3 class="settings__section__title">Separator decimals</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center">
          <div class="element-box-select">
            <el-select v-model="object['separator_decimals']">
              <el-option value="/"/>
              <el-option value="."/>
              <el-option value=","/>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Suffix</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input
            v-model="object['suffix']"
            placeholder="Suffix"
            class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6">
          <h3 class="settings__section__title">Prefix</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input
            v-model="object['prefix']"
            placeholder="Prefix"
            class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="ml20 mr20 mt20">
      <button class="library__add-library" @click="start">Start play</button>
    </div>
  </div>
</template>

<script>
  export default {
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings;
      },
    },
    methods: {
      start() {
        this.$bus.$emit('restartNumberAnimation', this.$store.getters.currentComponent.id);
      },
    },
  };
</script>
