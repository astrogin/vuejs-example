<template>
  <div v-if="object">
    <margin-settings :object="object.settings"/>
    <hr>
    <padding-settings :object="object.settings.container"/>
    <hr>
    <text-settings :object="object.settings.text"/>
    <hr>
    <icon-settings :object="object.settings.icon"/>
    <hr>
    <el-collapse>
      <el-collapse-item title="Cards" name="1">
        <div class="field_label">SHOW ACCEPTED CARDS</div>
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <select v-model="object.settings.cards['show']">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
        </div>
        <div class="field_label">INSIDE/OUTSIDE</div>
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <select  v-model="object.settings.cards['position']">
              <option value="inside">Inside</option>
              <option value="outside">Outside</option>
            </select>
          </div>
        </div>
        <div class="field_label">Size</div>
        <div class="row style-row">
          <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
            <el-slider v-model.number="object.settings.cards['size']" />
          </div>
          <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
            <div class="input">
              <input-number-changer
                v-model.number="object.settings.cards['size']"
                class="ipr"/>
            </div>
          </div>
        </div>
        <div class="field_label">Top Margin</div>
        <div class="row style-row">
          <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
            <el-slider
              v-model.number="object.settings.cards['margin-top']"
              :max="20" />
          </div>
          <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
            <div class="input">
              <input-number-changer
                v-model.number="object.settings.cards['margin-top']"
                class="ipr"/>
            </div>
          </div>
        </div>
        <div class="field_label">Space</div>
        <div class="row style-row">
          <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
            <el-slider
              v-model.number="object.settings.cards['space']"
              :max="10"
              :step="0.1" />
          </div>
          <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
            <div class="input">
              <input-number-changer
                v-model.number="object.settings.cards['space']"
                class="ipr"/>
            </div>
          </div>
        </div>
        <div class="mt20">
          <div
            v-for="(item, index) in object.settings.cards.items"
            :key="index"
            class="social_item w205"
            @click="item.active = !item.active">
            <img :src="item.base64" height="24">
            {{item.name}}
            <div class="fr" style="width:30px; height:30px;">
              <i :class="{'o20': !item.active}" class="fa fa-check" />
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <hr>
    <background-settings :object="object.settings.container"/>
    <hr>
    <border-settings :object="object.settings.container"/>
    <hr>
    <shadow-settings :object="object.settings.container"/>
    <hr>
    <other-settings :object="object.settings.container"/>
    <hr>
    <el-collapse>
      <el-collapse-item title="Align" name="1">
        <div class="row style-row">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <div :class="currentButtonAlign('left')" class="align_cmd" >
              <span class="icons8-align-left" @click="setButtonAlign('left')" />
            </div>
            <div :class="currentButtonAlign('center')" class="align_cmd">
              <span
                class="icons8-align-center"
                @click="setButtonAlign('center')" />
            </div>
            <div :class="currentButtonAlign('right')" class="align_cmd" >
              <span
                class="icons8-align-right"
                @click="setButtonAlign('right')" />
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>

  import backgroundSettings from 'parts/BackgroundType';
  import borderSettings from 'parts/Border';
  import marginSettings from 'parts/Margin';
  import paddingSettings from 'parts/Padding';
  import shadowSettings from 'parts/BoxShadow';
  import otherSettings from 'parts/Other';
  import textSettings from 'parts/Text';

  export default {
    components: {
      backgroundSettings,
      borderSettings,
      marginSettings,
      paddingSettings,
      shadowSettings,
      otherSettings,
      textSettings,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      currentButtonAlign(value) {
        if (this.object.settings['text-align'] === value) {
          return 'current';
        }
      },
      setButtonAlign(value) {
        this.object.settings['text-align'] = value;
      },
    },
  };
</script>
