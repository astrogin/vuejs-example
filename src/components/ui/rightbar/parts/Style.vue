<template>
  <el-collapse v-if="object['background']">
    <el-collapse-item title="Style" name="1">
      <part-balign v-if="balign" :object="balign" :attribute="alignAttribute"/>
      <part-align v-if="align" :object="align" :attribute="alignAttribute"/>
      <part-background-type :object="object" :page-settings="true"/>
      <part-radius :object="object"/>
      <part-border :object="object"/>
      <part-section-shadow :object="object"/>
      <part-transparency :object="object"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import partTransparency from 'parts/Transparency';
  import partSectionShadow from 'parts/BoxShadow';
  import partBorder from 'parts/Border';
  import partRadius from 'parts/Radius';
  import partBackgroundType from 'parts/BackgroundType';
  import partAlign from 'parts/Align';
  import partBalign from 'parts/BeautifulAlign';

  export default {
    components: {
      partTransparency,
      partSectionShadow,
      partBorder,
      partRadius,
      partBackgroundType,
      partAlign,
      partBalign,
    },
    props: {
      object: {
        type: Object,
        required: true,
      },
      pageSettings: {
        type: null,
        default: false,
      },
      align: {
        type: Object,
        default: null,
      },
      balign: {
        type: Object,
        default: null,
      },
      alignAttribute: {
        type: String,
        default: 'text-align',
      },
    },
  };
</script>
