<template>
  <div class="b-layout" >
    <div v-if="containers.length">
      <video
        v-if="object['background']['type'] == 'video'"
        id="bgvid"
        ref="bgvid"
        :poster="object['background']['poster_url']"
        :muted="object['background']['muted']"
        loop
        autoplay>
        <source
          v-if="object['background']['mp4_url'] != ''"
          :src="object['background']['mp4_url']"
          type="video/mp4">
        <source
          v-if="object['background']['webm_url'] != ''"
          :src="object['background']['webm_url']"
          type="video/webm">
      </video>


      <div
        v-if="object['background']['type'] == 'youtube'"
        class="video-background">
        <div class="video-foreground">
          <iframe :src="youtubeVideo()" frameborder="0" allowfullscreen/>
        </div>
      </div>

      <div
        v-if="object['background']['overlay'] &&
          (object['background']['type'] == 'video' ||
        object['background']['type'] == 'youtube')"
        class="bg_overlay"/>
    </div>

    <div class="b-layout__items">
      <transition-group name="flip-list" tag="div">
        <container
          v-for="(item, index) in containers"
          :id="item.id"
          :index="index"
          :settings="item.settings"
          :data="item"
          :type="item.type"
          :key="item.id" />
      </transition-group>
    </div>
    <div id="url2png-cheese"/>
    <undo-redo v-if="!isStatic" />
    <initial-page v-if="!isStatic" />
    <guides v-if="!isStatic" />
  </div>
</template>

<script>
  import initialPage from 'components/ui/InitialPage';
  import container from 'components/grid/Container';
  import guides from 'components/grid/Guides';
  import draggable from 'vuedraggable';
  import undoRedo from 'components/ui/UndoRedo';
  import {mapGetters, mapActions} from 'vuex';
  import _map from 'lodash.map';
  import api from 'api/api';


  export default {
    name: 'layout',
    components: {
      container,
      draggable,
      guides,
      initialPage,
      undoRedo,
    },
    data() {
      return {
        dragging: false,
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
      ]),
      fonts() {
        return this.$store.state.page.fonts;
      },
      containers: {
        get() {
          return this.$store.getters.nContainers;
        },
        set(object) {
          this.updateContainersList({list: _map(object, 'id')});
        },
      },

      object() {
        return this.$store.state.page.style;
      },

      placeholderYoutube() {
        if (typeof this.object['background']['youtube_placeholder']['image']
          !== 'undefined') {
            return `url("${this.object['background']['youtube_placeholder']['image']})`;
        } else {
          return false;
        }
      },
    },
    watch: {
      fonts: function(newValue, oldValue) {
        this.$emit('updateHead');
      },
    },
    created() {
      this.$bus.$on('updateHead', () => {
        this.$emit('updateHead');
      });

      this.$bus.$on('savePage', (callback, fcallback) => {
        if (!window.hasUnsavedChanges) {
          this.showSuccessAlert('You have no unsaved changes. Yet...');
          return;
        }
        this.$parent.isLoader = true;
        api.savePage(
          window.pageId,
          this.$store.state,
          (success) => {
            this.showSuccessAlert('Changes have been saved!');
            this.$parent.isLoader = false;
            window.hasUnsavedChanges = false;
            if (callback) callback();
          },
          (fail) => {
            this.showErrorAlert('Sorry, something went wrong...');
            this.$parent.isLoader = false;
            if (fcallback) fcallback();
          }
        );
      });
    },
    methods: {
      ...mapActions([
        'addContainer',
        'updateContainersList',
        'showSuccessAlert',
        'showErrorAlert',
      ]),
      addContainerTrigger() {
        this.$bus.$emit('switchModal', containerType, {}, {
          title: 'Add container',
        });
      },
      youtubeVideo() {
        let code = '';
        let url = this.object['background']['youtube_url'];

        if (url === '' || url === undefined) {
          return false;
        }

        url = url.replace(/(>|<)/gi, '')
          .split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/)/);

        if (url[2] !== undefined) {
          code = url[2].split(/[^0-9a-z_\-]/i);
          code = code[0];
        } else {
          code = url;
        }

        if (code === '') {
          return false;
        }

        let params = {
          rel: 0,
          wmode: 'transparent',
          controls: 0,
          showinfo: 0,
          disablekb: 0,
          autohide: 1,
          autoplay: 1,
          mute: this.object['background']['muted'],
          start: this.object['background']['start'],
          modestbranding: 1,
        };

        return 'https://www.youtube.com/embed/' + code + '?' + this.paramsToStr(params);
      },
      paramsToStr: function(params) {
        let str = '';

        for (let key in params) {
          if (str !== '') {
            str += '&';
          }
          str += key + '=' + params[key];
        }

        return str;
      },
    },
    head: {
      link: function() {
        return [
          {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css?family=' + this.fonts + ':400,700',
            type: 'text/css',
          },
        ];
      },
      style: function() {
        return [
          {
            type: 'text/css',
            inner: (function(componentThis) {
              let statelinkStyle = componentThis.$store.state.linkStyle;
              let inlineStyles = '';
              let index;
              let textDecoration;
              let color;
              // assemble inline css
              for (index in statelinkStyle) {
                if (statelinkStyle[index].name === null) {
                  continue;
                }

                color = (statelinkStyle[index].color !== null) ?
                  statelinkStyle[index].color : 'inherit';
                textDecoration = (statelinkStyle[index].underline === 'true') ?
                  'underline' : 'inherit';

                inlineStyles += '.' + statelinkStyle[index].name +
                  ' { color:' + color + '; text-decoration:' + textDecoration + ';} ';
              }

              return inlineStyles;
            })(this),
          },
        ];
      },
    },
  };
</script>
<style type="text/css">
  .flip-list-move {
    transition: transform 0.4s;
  }

  .bg_overlay {
    background-image: url('~assets/images/dots-overlay.png');
    background-repeat: repeat;
    position:fixed;
    top:0;
    bottom:0;
    left:0;
    right:0;
  }


  video#bgvid {
    position: fixed;
    top: 50%;
    left: 50%;
    min-width: 100%;
    min-height: 100%;
    width: auto;
    height: auto;
    -ms-transform: translateX(-50%) translateY(-50%);
    -moz-transform: translateX(-50%) translateY(-50%);
    -webkit-transform: translateX(-50%) translateY(-50%);
    transform: translateX(-50%) translateY(-50%);
    -webkit-background-size:cover;
    -moz-background-size:cover;
    -o-background-size:cover;
    background-size:cover;
    opacity:1;
    z-index:0
  }

  video#bgvid::-webkit-media-controls {
    display:none !important;
  }

  video#bgvid::-webkit-media-controls-start-playback-button {
    display: none !important;
  }

  .video-background iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .video-background {
    background: #000;
    position: fixed;
    top: 0; right: 0; bottom: 0; left: 0;
  }


  .video-foreground,
  .video-background iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  @media (min-aspect-ratio: 16/9) {
    .video-foreground { height: 300%; top: -100%; }
  }
  @media (max-aspect-ratio: 16/9) {
    .video-foreground { width: 300%; left: -100%; }
  }
</style>
