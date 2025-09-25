<template>
  <div :style="videoAlign">
    <div :id="'component_id-'+id" :style="containerStyle">
      <div
        v-hide-text-preview
        v-if="!videoLink && !isStatic"
        :style="videoContainerStyle"
        class="btn-widget-video"
        @click="openSidebarAfterTime()">
        Select
        <div>
          <b>Video</b>
          <i class="btn-widget-icon__video"/>
        </div>
        <!-- <span>Or drop video here</span> -->
      </div>

      <div
        v-if="!min && videoLink && this.object.settings.type !=
        'html5' && this.object.settings.type != 'custom'"
        :style="videoContainerStyle"
        class="video_wrapper widescreen">
        <iframe :src="videoLink" frameborder="0" allowfullscreen/>
      </div>

      <div
        v-if="this.object.settings.type == 'html5' && videoLink"
        class="html5_video">
        <video :style="videoContainerStyle"
               :controls="(object.settings.show_controls == 1)"
               :loop="(object.settings.loop == 1)"
               :autoplay="(object.settings.autoplay == 1)"
               :poster="this.object.settings.poster_image_url">
          <source :src="this.object.settings.mp4_url" type="video/mp4">
          <source :src="this.object.settings.webm_url" type="video/webm">
          <source :src="this.object.settings.ogg_url" type="video/ogg">
          Your browser does not support the video tag.
        </video>
      </div>

      <div
        v-if="this.object.settings.type == 'custom' &&
        this.object.settings.embed_code"
        :style="inlineStyles"
        v-html="this.object.settings.embed_code"/>

    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {mapGetters, mapActions} from 'vuex';
  import {getInlineStyles} from 'utils/utils.js';
  import {getColumnByComponentId} from 'utils/store-helper';
  import responsiveness from 'mixins/responsiveness';
  import {hideTextPreview} from 'utils/directives';
  // https://ia800502.us.archive.org/10/items/WebmVp8Vorbis/webmvp8_512kb.mp4
  // https://archive.org/download/WebmVp8Vorbis/webmvp8.webm
  // https://archive.org/download/WebmVp8Vorbis/webmvp8.ogv
  // https://archive.org/download/WebmVp8Vorbis/webmvp8.gif
  export default Vue.extend({
    name: 'videoComponent',
    directives: {hideTextPreview},
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
      min: {
        type: null,
        default: null,
      },
    },
    computed: {
      ...mapGetters([
        'toolsElement',
        'isStatic',
        'guidesState',
      ]),
      object() {
        return this.$store.state.grid.components[this.id];
      },
      inlineStyles() {
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      containerStyle() {
        let wrapperSettings = this.deviceSettingsRender.settings.wrapper;
        let settings = this.deviceSettingsRender.settings;
        let styles = {
          'max-width': '100%',
          'padding-top': wrapperSettings['padding-top'] + 'px',
          'padding-bottom': wrapperSettings['padding-bottom'] + 'px',
          'padding-right': wrapperSettings['padding-right'] + 'px',
          'padding-left': wrapperSettings['padding-left'] + 'px',
          'margin-top': wrapperSettings['margin-top'] + 'px',
          'margin-bottom': wrapperSettings['margin-bottom'] + 'px',
        };

        if (settings['custom-width'] === 'custom') {
          let calcWidth = settings.width;
          if (settings['width-type'] === 'px') {
            calcWidth += wrapperSettings['padding-right'];
            calcWidth += wrapperSettings['padding-left'];
          }
          styles['width'] = calcWidth + settings['width-type'];
        }

        return styles;
      },
      videoContainerStyle() {
        let settings = this.deviceSettingsRender.settings;
        return getInlineStyles({
          'overflow': 'hidden',
          'opacity': settings['opacity'],
          'border-width': settings['border-width'],
          'border-radius': settings['border-radius'],
          'border-style': settings['border-style'],
          'border-color': settings['border-color'],
          'box-shadow': settings['box-shadow'],
        });
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      videoAlign() {
        let align = 'center';
        let settingsAlign = this.deviceSettingsRender.settings.align;
        if (settingsAlign === 'inner') {
          settingsAlign = this.column.settings.align;
        }

        switch (settingsAlign) {
        case 'left':
          align = 'flex-start';
          break;
        case 'center':
          align = 'center';
          break;
        case 'right':
          align = 'flex-end';
          break;
        }

        return {
          'display': 'flex',
          'justify-content': align,
        };
      },
      youtubeId() {
        let url = this.object.settings.youtube_url;

        if (url === '' || url === undefined) {
          return '22';
        }

        let code = '';
        url = url.replace(/(>|<)/gi, '');
        url = url.split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/)/);

        if (url[2] !== undefined) {
          code = url[2].split(/[^0-9a-z_-]/i);
          code = code[0];
        } else {
          code = url;
        }

        return code;
      },
      vimeoId() {
        let url = this.object.settings.vimeo_url;

        let match = url.match(/https?:\/\/(?:www\.)?vimeo.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|)(\d+)(?:$|\/|\?)/);
        if (match) {
          return match[3];
        }
        return '';
      },
      videoLink() {
        const settings = this.object.settings;
        const autoplay = +settings.autoplay;
        const showControls = +settings.show_controls;
        const showTitle = +settings.show_video_title;

        if (settings.type === 'youtube' && this.youtubeId) {
          return 'https://www.youtube.com/embed/' + this.youtubeId +
            '?rel=0&autoplay=' + autoplay +
            '&wmode=transparent' +
            '&controls=' + showControls +
            '&showinfo=' + showTitle;
        }

        if (settings.type === 'vimeo' && this.vimeoId) {
          return 'https://player.vimeo.com/video/' + this.vimeoId +
            '?autoplay=' + autoplay +
            '&loop=' + +settings.loop;
        }

        if (settings.type === 'html5' &&
        (settings.mp4_url || settings.webm_url || settings.ogg_url)) {
          return 'set';
        }

        if (settings.type === 'custom' && settings.embed_code) {
          return 'set';
        }

        return '';
      },
    },
    methods: {
      ...mapActions([
        'openSidebar',
      ]),
      openSidebarAfterTime() {
        if (this.guidesState === 'free' || this.guidesState === 'component') {
          setTimeout(() => {
            this.openSidebar({
              section: this.toolsElement.object.name,
              tab: 'style',
            });
          }, 100);
        }
      },
    },
  });
</script>
<style type="text/css">
.video_wrapper {
  height: 0;
  padding-bottom: 75.11%;
  position: relative;
  overflow: hidden;
  z-index:1;
}
.video_wrapper.widescreen {
  padding-bottom: 56.25%;
}
.video_wrapper.ultrawidescreen {
  padding-bottom: 40.25%;
}

.video_wrapper embed,
.video_wrapper iframe,
.video_wrapper object,
.video_wrapper video {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  position: absolute;
}

.html5_video {
  width: 100%!important;
  height: auto!important;
}
</style>
