<template>
  <div>
    <el-collapse>
      <el-collapse-item title="Other settings" name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-7 col-lg-7 col-sm-7 col-xs-7">
              <h3 class="settings__section__title">Transparency</h3>
            </div>
            <div class="col-md-5 col-lg-5 col-sm-5 col-xs-5">
              <input
                v-model.number="object['opacity']"
                type="number"
                class="input-width-border">
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>


<script>
  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
  };
</script>
