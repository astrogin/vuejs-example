<template>
  <el-collapse>
    <el-collapse-item title="Name font" name="1">
      <div class="row">
        <div class="col-xs-12 d-flex justify-content-around">
          <p class="text-style__settings">Settings</p>
          <p class="text-style__duplicate">Duplicate</p>
          <p class="text-style__delete">Delete</p>
        </div>
      </div>
      <text-settings v-if="openStyleText" :object="object"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import textSettings from 'parts/Text';

  export default {
    components: {
      textSettings,
    },
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        openStyleText: false,
      };
    },
  };
</script>
