<template>
  <div>
    <div class="field_label">Height</div>
    <div class="row style-row">
      <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
        <el-slider v-model.number="object['line-height']" :max="200" />
      </div>
      <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
        <div class="input">
          <input-number-changer
            v-model.number="object['line-height']"
            class="ipr"/>
        </div>
      </div>
    </div>
    <div class="field_label">Distance</div>
    <div class="row style-row">
      <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
        <el-slider v-model.number="object['margin-left']" :max="100" />
      </div>
      <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
        <div class="input">
          <input-number-changer
            v-model.number="object['margin-left']"
            class="ipr"/>
        </div>
      </div>
    </div>
    <hr>
    <padding-settings :object="object"/>
    <hr>
    <div class="rb_sub_menu_circle mb30 mt30" style="margin-left:25px">
      <div :class="{'current': !hover}"  @click="hover = false">
        <img src="~assets/images/dd-off.png">
      </div>
      OFF
      <div
        :class="{'current': hover}"
        style="margin-left:20px"
        @click="hover = true">
        <img src="~assets/images/dd-on.png">
      </div>
      ON
    </div>

    <div v-if="!hover">
      <text-settings :object="object"/>
      <hr>
      <background-settings :object="object"/>
      <hr>
      <border-settings :object="object"/>
      <hr>
      <shadow-settings :object="object"/>
      <hr>
    </div>
    <div v-else>
      <text-settings :object="object.hover"/>
      <hr>
      <background-settings :object="object.hover"/>
      <hr>
      <border-settings :object="object.hover"/>
      <hr>
      <shadow-settings :object="object.hover"/>
      <hr>
    </div>
  </div>
</template>

<script>
  import paddingSettings from 'parts/Padding';
  import textSettings from 'parts/Text';
  import backgroundSettings from 'parts/BackgroundType';
  import borderSettings from 'parts/Border';
  import shadowSettings from 'parts/BoxShadow';

  export default {
    components: {
      paddingSettings,
      textSettings,
      backgroundSettings,
      borderSettings,
      shadowSettings,
    },
    props: {
      object: {
        type: null,
        default: {},
      },
    },
    data() {
      return {
        hover: false,
      };
    },
  };
</script>
