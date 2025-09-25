<template>
  <el-collapse v-if="item" class="pr-20 pl-20">
    <el-collapse-item title="Custom text style">
      <part-text-hover v-if="hover" :object="item"/>
      <part-text v-else :object="item" />
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import partText from 'parts/Text';
  import partTextHover from 'parts/TextHover';

  export default {
    components: {
      partText,
      partTextHover,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
      hover: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>
