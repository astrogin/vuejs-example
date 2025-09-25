<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Action type</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item['action-type']">
            <el-option label="None" value="" />
            <el-option label="Submit order / form" value="submit" />
            <el-option label="Open the popup" value="popup"/>
            <el-option label="Go to website url" value="url" />
            <el-option label="Next step in funnel" value="step" />
            <el-option label="Scroll to row / section" value="scroll" />
            <el-option label="Show / hide action" value="show" />
          </select-with-tooltip>
        </div>
      </div>
    </div>


    <div v-if="item['action-type'] === 'popup'"
         class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <select-with-tooltip
            v-model="item['action-popup-id']"
            placeholder="Select a popup"
            no-data-text="No popups found">
            <el-option
              v-for="item in popups"
              :key="item.id"
              :value="item.id"
              :label="item.popupSettings.name"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="item['action-type'] === 'url'">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center just-content-end">
            <input v-model="item['action-url']" placeholder="Your link">
          </div>
        </div>
      </div>

      <div
        v-if="item['action-type'] === 'url'"
        class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="item['action-url-type']">
              <el-option value="_self" label="Open in same window"/>
              <el-option value="_blank" label="Open in new tab/window"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
    </div>


    <div v-if="item['action-type'] === 'scroll'"
         class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="item['action-scroll']">
            <el-option-group v-if="sections.length" label="Sections">
              <el-option
                v-for="(secs, index) in sections"
                :key="index"
                :value="secs.id"
                :label="secs.settings.name"/>
            </el-option-group>
            <el-option-group v-if="sections.length" label="Rows">
              <template v-for="secs in sections">
                <el-option
                  v-for="row in rows(secs.id)"
                  :key="row.id"
                  :value="row.id"
                  :label="row.id"/>
              </template>
            </el-option-group>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="item['action-type'] === 'show'">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-4 d-flex align-items-center">
            <h3 class="settings__section__title">Show</h3>
          </div>
          <div class="col-xs-8 d-flex align-items-center just-content-end p0">
            <select-with-tooltip v-model="item['action-show']" multiple collapse-tags>
              <el-option-group v-if="sections.length" label="Sections">
                <el-option
                  v-for="(secs, index) in sections"
                  :key="index"
                  :value="secs.id"
                  :label="secs.settings.name"/>
              </el-option-group>
              <el-option-group v-if="sections.length" label="Rows">
                <template v-for="secs in sections">
                  <el-option
                    v-for="row in rows(secs.id)"
                    :key="row.id"
                    :value="row.id"
                    :label="row.id"/>
                </template>
              </el-option-group>
              <el-option-group v-if="components.length" label="Components">
                <template>
                  <el-option
                    v-for="comp in components"
                    :key="comp"
                    :value="comp"
                    :label="comp"/>
                </template>
              </el-option-group>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-4 d-flex align-items-center">
            <h3 class="settings__section__title">Hide</h3>
          </div>
          <div class="col-xs-8 d-flex align-items-center just-content-end p0">
            <select-with-tooltip v-model="item['action-hide']" multiple collapse-tags>
              <el-option-group v-if="sections.length" label="Sections">
                <el-option
                  v-for="(secs, index) in sections"
                  :key="index"
                  :value="secs.id"
                  :label="secs.settings.name"/>
              </el-option-group>
              <el-option-group v-if="sections.length" label="Rows">
                <template v-for="secs in sections">
                  <el-option
                    v-for="row in rows(secs.id)"
                    :key="row.id"
                    :value="row.id"
                    :label="row.id"/>
                </template>
              </el-option-group>
              <el-option-group v-if="components.length" label="Components">
                <template>
                  <el-option
                    v-for="comp in components"
                    :key="comp"
                    :value="comp"
                    :label="comp"/>
                </template>
              </el-option-group>
            </select-with-tooltip>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      popups() {
        return this.$store.getters.nPopups;
      },
      sections() {
        return this.$store.getters.nContainers;
      },
      rows() {
        return this.$store.getters.nRows;
      },
      components() {
        return this.$store.getters.allComponents;
      },
    },
    methods: {
      back() {
        this.$parent.isEditButtonAction = false;
      },
    },
  };
</script>
