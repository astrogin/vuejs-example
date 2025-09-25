<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Width</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.width"
            class="input-width-border with-select"/>
          <div class="element-box-select">
            <el-select v-model="object['width-type']">
              <el-option value="px"/>
              <el-option value="%"/>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Height</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.height"
            class="input-width-border with-select"/>
          <div class="element-box-select">
            <el-select v-model="object['height-type']">
              <el-option value="px"/>
              <el-option value="%"/>
            </el-select>
          </div>
        </div>
      </div>
    </div> -->
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Orientation</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.orientation">
            <el-option value="horizontal" label="Horizontal"/>
            <el-option value="vertical" label="Vertical"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Elements distance</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.distance"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">GDPR compliance</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.gdpr.value"
              type="checkbox"
              class="input-yes">
            <span/>
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Autoresponder</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.autoresponder">
            <el-option
              v-for="item in autoresponderList"
              :key="item.name"
              :value="item.name"
              :label="item.label" />
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="object.autoresponder != 'custom'">
      <div
        v-if="object.autoresponder != 'igloo' &&
        object.autoresponder != 'gotowebinar'"
        class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Account</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <select-with-tooltip
              v-model="object.account"
              no-data-text="No accounts found"
              @change="getAccountLists">
              <el-option
                v-for="option in autoresponders"
                v-if="autoresponders !== []"
                :value="option.id"
                :key="option.id"
                :label="option.name" />
            </select-with-tooltip>
          </div>
        </div>
        <div v-show="lists.length > 0" class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">List</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="object.list">
              <el-option
                v-for="option in lists"
                :value="option.id"
                :key="option.id"
                :label="option.name" />
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div
        v-if="object.autoresponder == 'gotowebinar'"
        class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <h3 class="settings__section__title">GoToWebinar url</h3>
          </div>
        </div>
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center just-content-end">
            <input
              v-model="object.gotowebinarUrl"
              type="text"
              class="text-in-input text-in-input_url"
              placeholder="Url...">
            <div class="unit">
              <i
                class="fa fa-question-circle pointer"
                @click="tipGotowebinar = !tipGotowebinar"/>
            </div>
          </div>
        </div>
        <div class="row d-flex align-items-center">
          <div class="col-xs-12 d-flex align-items-center">
            <div class="library__description">
              <div v-show="tipGotowebinar" class="mb10">
                <strong>TIP</strong>: If using GoToWebinar, enter your
                registration URL here. To find the webinar registration URL you
                will follow these directions: Log in at
                <a
                  href="https://global.gotowebinar.com"
                  target="_blank"
                  class="light_blue">https://global.gotowebinar.com
                </a>. Select
                My Webinars in the left navigation. Click the title of the
                webinar. On the Manage Webinar page, select Share on the
                top-left corner. Then select Copy Webinar Information.
              </div>
              <div>
                <strong>NOTE</strong>: Make sure to setup your webinar to ONLY
                require first name, last name and email OR registration will
                fail. All buyers will be signed up to the webinar you enter
                below.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-4 d-flex align-items-center">
            <h3 class="settings__section__title">Contest</h3>
          </div>
          <div class="col-xs-8 d-flex align-items-center just-content-end">
            <select-with-tooltip
              v-model="selectedContest"
              no-data-text="You have no contests yet.">
              <el-option
                v-for="(contest, index) in contests"
                :key="index"
                :label="contest"
                :value="contest" />
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-9 d-flex align-items-center">
            <h3 class="settings__section__title">Redirect on submit</h3>
          </div>
          <div class="col-xs-3 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="object.redirect.value"
                class="input-yes"
                type="checkbox">
              <span />
            </label>
          </div>
        </div>
      </div>
      <input
        v-if="object.redirect.value"
        v-model="object.redirect.url"
        class="text-in-input"
        placeholder="Redirect Url">
    </div>
    <div v-else class="modal-sidebar__settings-item">
      <span class="field_label">Paste Form Html Code</span>
      <el-input
        v-model="object.customHtml"
        :rows="12"
        resize="vertical"
        type="textarea"
        class="w205"
        style="height:130px"
        placeholder="Custom html code.." />
    </div>
  </div>
</template>

<script>
  import {COMMON_DATA} from 'config/common-data.js';
  import api from 'api/api';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    data() {
      return {
        autoresponderList: COMMON_DATA['autoresponders-list'],
        lists: [],
        tipGotowebinar: false,
        selectedContest: null,
        contests: [],
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings;
      },
      autoresponders() {
        let vm = this;
        if (window.pageSettings === undefined) {
          return [];
        }

        return window.pageSettings.autoresponders.filter(function(item) {
          return item.platform === vm.object.autoresponder;
        });
      },
    },
    methods: {
      getAccountLists() {
        // console.log('Getting account autoresponders list');
        api.getAutoresponderLists(
          this.object.account,
          (lists) => {
            this.lists = lists;
          },
          (error) => {
            console.log(error);
          }
        );
      },
    },
  };
</script>
