<template>
  <el-collapse v-if="item" class="pr-20 pl-20">
    <el-collapse-item title="Custom text style">
      <part-text :object="item" />
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import partText from 'parts/TextHover';

  export default {
    components: {
      partText,
    },
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
  };
</script>
