<template>
  <div v-loading="loading" class="select_template">
    <div class="modal__btn-close" @click="cancelTrigger">
      <span class="icons8-delete-2" />
    </div>
    <div class="leftbar">
      <div class="search">
        <input
          v-model="searchStr"
          placeholder="Search template"
          type="text">
        <i class="far fa-search" />
      </div>
      <div class="section_selector">
        <div
          v-for="(section, index) in filteredSections"
          :class="{current: selected && (section.id == selected.id)}"
          :key="index"
          class="item"
          @click="select(section)">
          {{section.name}}
        </div>
      </div>
      <div v-if="!loading && (filteredSections.length === 0)">
        No templates found
      </div>
    </div>
    <div v-loading="!iframeReady && selected" class="rightbar">
      <div class="iframe-wrap">
        <iframe
          v-if="selected"
          :style="resolveStyle"
          :src="selected.preview_url"
          :class="{'loading': !iframeReady}"
          class="section_preview"
          @load="iframeLoaded"/>
        <div v-else class="error">
          Select template to preview
        </div>
      </div>
      <div v-if="iframeReady && selected" class="actions">
        <button class="btn-save" @click="remove">
          <span>Remove</span>
        </button>
        <div class="modal__btn-save" @click="addToPage">
          <i class="far fa-plus" />
          <span>Add the template</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {Http} from 'bootstrap/http';
  import {mapActions} from 'vuex';

  export default {
    props: {
      containerIndex: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        loading: true,
        tab: 'uploaded',
        sections: [],
        selected: null,
        iframeReady: false,
        searchStr: '',
      };
    },
    computed: {
      filteredSections() {
        if (this.searchStr !== '') {
          return this.sections.filter((section) => {
            return section.name.toLowerCase()
              .indexOf(this.searchStr.toLowerCase()) > -1;
          });
        } else {
          return this.sections;
        }
      },
    },
    created() {
      this.fetch();
    },
    methods: {
      ...mapActions([
        'addContainer',
        'removeContainer',
      ]),
      cancelTrigger() {
        this.$emit('out');
      },
      changeTab(tab) {
        this.tab = tab;
      },
      select(item) {
        this.selected = item;
        this.iframeReady = false;
      },
      fetch() {
        let ctx = this;
        ctx.loading = true;
        Http.get('sections')
          .then(
            (response) => {
              ctx.sections = response.data.data;
              ctx.loading = false;
            }
          ).catch(() => {
            ctx.loading = false;
        });
      },
      addToPage() {
        this.$store.commit('INSERT_TPL_CONTAINER', {
          containerIndex: this.containerIndex,
          tpl: this.selected.settings,
        });

        this.$emit('out');
      },
      remove() {
        let ctx = this;
        ctx.loading = true;
        Http
          .delete(`sections/${this.selected.id}`)
          .then(
            (response) => {
              ctx.selected = null;
              ctx.loading = false;
              ctx.fetch();
            }
          ).catch(() => {
            ctx.loading = false;
        });
      },
      iframeLoaded() {
        this.iframeReady = true;
      },
    },
  };
</script>
