<template>
  <div v-if="!isStatic">
    <transition name="el-zoom-in-center">
      <div v-if="getAlertState" class="alert">
        <div :class="getAlertClass">{{getAlertMessage}}</div>
      </div>
    </transition>
    <top-bar-menu v-if="!sidebarState.open" />
    <div id="rightbar" :class="{'over__element': isOverClass}">
      <tools-box />
      <div
        id="rb_left"
        :data="rightbarState.open"
        :class="rightbarState.section + rightbarState.tab">
        <div class="es_subs">
          <component v-bind:is="rightbarState.section + 'TopBar'" />
        </div>
        <div v-bar class="right_sub">
          <div>
            <div class="settings_wrapper">
              <component v-bind:is="rightbarState.section + rightbarState.tab"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import toolsBox from 'components/ui/tools/Box';
  import $ from 'jquery';
  import { mapGetters, mapActions } from 'vuex';
  import { TweenMax } from 'gsap';
  import settingsTopBar from 'components/ui/rightbar/settings/TopBar';
  import settingsStyle from 'components/ui/rightbar/settings/Style';
  import topBarMenu from 'components/ui/rightbar/TopBarMenu';

  import sectionTopBar from 'components/ui/rightbar/section/TopBar';
  import sectionStyle from 'components/ui/rightbar/section/Style';
  import sectionAnimation from 'components/ui/rightbar/section/Animation';

  import rowTopBar from 'components/ui/rightbar/row/TopBar';
  import rowStyle from 'components/ui/rightbar/row/Style';
  import rowAnimation from 'components/ui/rightbar/row/Animation';

  import columnTopBar from 'components/ui/rightbar/column/TopBar';
  import columnStyle from 'components/ui/rightbar/column/Style';
  import columnAnimation from 'components/ui/rightbar/column/Animation';

  import popupsTopBar from 'components/ui/rightbar/popups/TopBar';
  import popupsStyle from 'components/ui/rightbar/popups/Style';

  import elementTopBar from 'components/ui/rightbar/elementSelect/TopBar';
  import elementStyle from 'components/ui/rightbar/elementSelect/Style';

  import textComponentTopBar from 'components/ui/rightbar/textComponent/TopBar';
  import textComponentAnimation
    from 'components/ui/rightbar/textComponent/Animation';
  import textComponentText from 'components/ui/rightbar/textComponent/Text';
  import textComponentAction from 'components/ui/rightbar/textComponent/Action';
  import textComponentContainer
    from 'components/ui/rightbar/textComponent/Container';

  import headlineTopBar from 'components/ui/rightbar/headline/TopBar';
  import headlineStyle from 'components/ui/rightbar/headline/Style';
  import headlineAnimation from 'components/ui/rightbar/headline/Animation';
  import headlineText from 'components/ui/rightbar/headline/Text';
  import headlineAction from 'components/ui/rightbar/headline/Action';
  import headlineContainer from 'components/ui/rightbar/headline/Container';

  import numberTopBar from 'components/ui/rightbar/number/TopBar';
  import numberStyle from 'components/ui/rightbar/number/Style';
  import numberAnimation from 'components/ui/rightbar/number/Animation';
  import numberText from 'components/ui/rightbar/number/Text';
  import numberContainer from 'components/ui/rightbar/number/Container';

  import dividerTopBar from 'components/ui/rightbar/divider/TopBar';
  import dividerStyle from 'components/ui/rightbar/divider/Style';
  import dividerAnimation from 'components/ui/rightbar/divider/Animation';
  import dividerContainer from 'components/ui/rightbar/divider/Container';

  import customTopBar from 'components/ui/rightbar/custom/TopBar';
  import customStyle from 'components/ui/rightbar/custom/Style';
  import customAnimation from 'components/ui/rightbar/custom/Animation';

  import imageSelectorTopBar from 'components/ui/rightbar/imageSelector/TopBar';
  import imageSelectorAnimation
    from 'components/ui/rightbar/imageSelector/Animation';
  import imageSelectorImage from 'components/ui/rightbar/imageSelector/Image';
  import imageSelectorAction from 'components/ui/rightbar/imageSelector/Action';
  import imageSelectorContainer
    from 'components/ui/rightbar/imageSelector/Container';

  import iconSelectorTopBar from 'components/ui/rightbar/iconSelector/TopBar';
  import iconSelectorAnimation
    from 'components/ui/rightbar/iconSelector/Animation';
  import iconSelectorImage from 'components/ui/rightbar/iconSelector/Image';
  import iconSelectorContainer
    from 'components/ui/rightbar/iconSelector/Container';
  import iconSelectorAction
    from 'components/ui/rightbar/iconSelector/Action';

  import socialTopBar from 'components/ui/rightbar/social/TopBar';
  import socialStyle from 'components/ui/rightbar/social/Style';
  import socialAnimation from 'components/ui/rightbar/social/Animation';
  import socialContainer from 'components/ui/rightbar/social/Container';

  import menuComponentTopBar from 'components/ui/rightbar/menuComponent/TopBar';
  import menuComponentStyle from 'components/ui/rightbar/menuComponent/Style';
  import menuComponentMenuitems
    from 'components/ui/rightbar/menuComponent/MenuItems';
  import menuComponentAnimation
    from 'components/ui/rightbar/menuComponent/Animation';
  import menuComponentNavigation
    from 'components/ui/rightbar/menuComponent/Navigation';
  import menuComponentSubnavigation
    from 'components/ui/rightbar/menuComponent/Subnavigation';

  import mobileMenuComponentTopBar
    from 'components/ui/rightbar/mobileMenuComponent/TopBar';
  import mobileMenuComponentStyle
    from 'components/ui/rightbar/mobileMenuComponent/Style';
  import mobileMenuComponentImage
    from 'components/ui/rightbar/mobileMenuComponent/Image';
  import mobileMenuComponentMenuitems
    from 'components/ui/rightbar/mobileMenuComponent/Menuitems';
  import mobileMenuComponentAnimation
    from 'components/ui/rightbar/mobileMenuComponent/Animation';

  import buttonComponentTopBar
    from 'components/ui/rightbar/buttonComponent/TopBar';
  import buttonComponentStyle
    from 'components/ui/rightbar/buttonComponent/Style';
  import buttonComponentAnimation
    from 'components/ui/rightbar/buttonComponent/Animation';
  import buttonComponentImage
    from 'components/ui/rightbar/buttonComponent/Image';
  import buttonComponentAction
    from 'components/ui/rightbar/buttonComponent/Action';
  import buttonComponentText
    from 'components/ui/rightbar/buttonComponent/Text';
  import buttonComponentShape
    from 'components/ui/rightbar/buttonComponent/Shape';
  import buttonComponentContainer
    from 'components/ui/rightbar/buttonComponent/Container';

  import bulletsTopBar from 'components/ui/rightbar/bullets/TopBar';
  import bulletsText from 'components/ui/rightbar/bullets/Text';
  import bulletsAnimation from 'components/ui/rightbar/bullets/Animation';
  import bulletsImage from 'components/ui/rightbar/bullets/Image';
  import bulletsContainer from 'components/ui/rightbar/bullets/Container';

  import slideshowTopBar from 'components/ui/rightbar/slideshow/TopBar';
  import slideshowStyle from 'components/ui/rightbar/slideshow/Style';
  import slideshowAnimation from 'components/ui/rightbar/slideshow/Animation';
  import slideshowImage from 'components/ui/rightbar/slideshow/Image';
  import slideshowContainer from 'components/ui/rightbar/slideshow/Container';

  import emailFormTopBar from 'components/ui/rightbar/emailForm/TopBar';
  import emailFormStyle from 'components/ui/rightbar/emailForm/Style';
  import emailFormItems from 'components/ui/rightbar/emailForm/Items';
  import emailFormThemes from 'components/ui/rightbar/emailForm/Themes';
  import emailFormAnimation from 'components/ui/rightbar/emailForm/Animation';
  import emailFormContainer from 'components/ui/rightbar/emailForm/Container';

  import fbTopBar from 'components/ui/rightbar/fb/TopBar';
  import fbStyle from 'components/ui/rightbar/fb/Style';

  import timerTopBar from 'components/ui/rightbar/timer/TopBar';
  import timerTimer from 'components/ui/rightbar/timer/Timer';
  import timerAnimation from 'components/ui/rightbar/timer/Animation';
  import timerText from 'components/ui/rightbar/timer/Text';
  import timerShape from 'components/ui/rightbar/timer/Shape';
  import timerContainer from 'components/ui/rightbar/timer/Container';

  import videoComponentTopBar
    from 'components/ui/rightbar/videoComponent/TopBar';
  import videoComponentStyle
    from 'components/ui/rightbar/videoComponent/Style';
  import videoComponentContainer
    from 'components/ui/rightbar/videoComponent/Container';

  import libraryTopBar from 'components/ui/rightbar/library/TopBar';
  import libraryText from 'components/ui/rightbar/library/Text';
  import libraryColor from 'components/ui/rightbar/library/Color';

  export default {
    components: {
      topBarMenu,
      toolsBox,
      popupsTopBar,
      popupsStyle,
      settingsTopBar,
      settingsStyle,
      sectionTopBar,
      sectionAnimation,
      sectionStyle,
      rowTopBar,
      rowStyle,
      rowAnimation,
      columnTopBar,
      columnStyle,
      columnAnimation,
      textComponentTopBar,
      textComponentAnimation,
      textComponentAction,
      textComponentText,
      textComponentContainer,
      headlineTopBar,
      headlineStyle,
      headlineAnimation,
      headlineText,
      headlineAction,
      headlineContainer,
      numberTopBar,
      numberStyle,
      numberAnimation,
      numberText,
      numberContainer,
      dividerTopBar,
      dividerStyle,
      dividerAnimation,
      dividerContainer,
      imageSelectorTopBar,
      imageSelectorAnimation,
      imageSelectorImage,
      imageSelectorAction,
      imageSelectorContainer,
      videoComponentTopBar,
      videoComponentStyle,
      videoComponentContainer,
      iconSelectorTopBar,
      iconSelectorAnimation,
      iconSelectorAction,
      iconSelectorImage,
      iconSelectorContainer,
      socialTopBar,
      socialStyle,
      socialAnimation,
      socialContainer,
      timerTopBar,
      timerShape,
      timerTimer,
      timerAnimation,
      timerText,
      timerContainer,
      customTopBar,
      customStyle,
      customAnimation,
      menuComponentTopBar,
      menuComponentStyle,
      menuComponentMenuitems,
      menuComponentAnimation,
      menuComponentNavigation,
      menuComponentSubnavigation,
      mobileMenuComponentTopBar,
      mobileMenuComponentStyle,
      mobileMenuComponentImage,
      mobileMenuComponentAnimation,
      mobileMenuComponentMenuitems,
      buttonComponentTopBar,
      buttonComponentStyle,
      buttonComponentAnimation,
      buttonComponentImage,
      buttonComponentAction,
      buttonComponentText,
      buttonComponentShape,
      buttonComponentContainer,
      bulletsTopBar,
      bulletsText,
      bulletsAnimation,
      bulletsImage,
      bulletsContainer,
      slideshowTopBar,
      slideshowStyle,
      slideshowAnimation,
      slideshowImage,
      slideshowContainer,
      emailFormTopBar,
      emailFormAnimation,
      emailFormStyle,
      emailFormItems,
      emailFormThemes,
      emailFormContainer,
      fbTopBar,
      fbStyle,
      libraryTopBar,
      libraryText,
      libraryColor,
      elementStyle,
      elementTopBar,
    },
    computed: {
      ...mapGetters([
        'sidebarState',
        'toolsElement',
        'rulersState',
        'isStatic',
        'getAlertState',
        'getAlertClass',
        'getAlertMessage',
        'currentPopup',
        'currentComponent',
      ]),
      rightbarState() {
        if (this.sidebarState.open) {
          const hasSmallBar = this.sidebarState.section !== 'element';
          TweenMax.to('.l-general', 0.2, {
            force3D: 'auto',
            marginRight: hasSmallBar ? 245 : 215,
            onComplete() {
              $('.l-general').css({ transform: 'none' });
            },
          });
          TweenMax.to('#rightbar', 0.2, {
            force3D: 'auto',
            width: 290,
            onComplete() {
              $('.l-general').css({ transform: 'none' });
            },
          });
          TweenMax.to('#rb_left', 0.2, {
            force3D: 'auto',
            x: 0,
          });
        } else {
          TweenMax.to('.l-general', 0.2, {
            force3D: 'auto',
            marginRight: 0,
            onComplete() {
              $('.l-general').css({
                transform: 'none',
              });
            },
          });
          TweenMax.to('#rightbar', 0.2, {
            force3D: 'auto',
            width: 50,
            onComplete() {
              $('.l-general').css({
                transform: 'none',
              });
            },
          });

          TweenMax.to('#rightbar', 0.2, {
            force3D: 'auto',
            // width: 76
            width: 50,
          });
          TweenMax.to('#rb_left', 0.2, {
            force3D: 'auto',
            x: 290,
          });
        }
        return this.sidebarState;
      },
      object() {
        return this.currentComponent;
      },
      isOverClass() {
        return this.currentPopup;
      },
    },
    methods: {
      ...mapActions([
        'toggleSidebar',
        'openSidebar',
        'openMobilePreview',
        'togglePageSettings',
        'toggleGuides',
        'showSuccessAlert',
        'showErrorAlert',
      ]),
      exit() {
        window.location = window.localStorage.getItem('exitUrl');
      },
    },
  };
</script>
