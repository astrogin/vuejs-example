<template>
  <el-collapse v-if="item" class="pr-20 pl-20">
    <el-collapse-item title="Shape style">
      <part-background :object="item" no-img/>
      <part-radius :object="item"/>
      <part-border :object="item"/>
      <part-shadow :object="item"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import partBackground from 'parts/BackgroundType';
  import partRadius from 'parts/Radius';
  import partBorder from 'parts/Border';
  import partShadow from 'parts/BoxShadow';

  export default {
    components: {
      partBackground,
      partRadius,
      partBorder,
      partShadow,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
  };
</script>
