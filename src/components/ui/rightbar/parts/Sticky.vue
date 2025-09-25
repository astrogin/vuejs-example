<template>
  <div>
    <el-collapse >
      <el-collapse-item title="Sticky" name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-10 d-flex align-items-center">
              <h3 class="settings__section__title">Sticky section</h3>
            </div>
            <div class="col-xs-2
              d-flex align-items-center
              just-content-end
              pl-0">
              <label class="checkbox-label">
                <input
                  v-model="object['sticky']"
                  class="input-yes"
                  type="checkbox">
                <span/>
              </label>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Position</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object['stickyPosition']">
                <el-option label="Top" value="top"/>
                <el-option label="Bottom" value="bottom"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-10 d-flex align-items-center">
              <h3 class="settings__section__title">Hover sections</h3>
            </div>
            <div
              class="col-xs-2 d-flex align-items-center just-content-end pl-0">
              <label class="checkbox-label">
                <input
                  v-model="object['stickyHover']"
                  class="input-yes"
                  type="checkbox">
                <span/>
              </label>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">
                Margin {{ object['stickyPosition'] }}
              </h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['stickyMargin']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Z Index</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['stickyZIndex']"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>


<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
  };
</script>
