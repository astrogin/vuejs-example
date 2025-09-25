require('utils/icon-library');

import 'animate.css/animate.min.css';
import 'element-ui/lib/theme-chalk/index.css';
import '../styles/index.scss';

import VueBar from 'vuebar';
import SocialSharing from 'vue-social-sharing';
import FacebookSdk from 'plugins/fb-sdk';
import ExtendedColorPicker from 'plugins/ExtendedColorPicker';

import VueToastr from '@deveodk/vue-toastr';
import '@deveodk/vue-toastr/dist/@deveodk/vue-toastr.css';

import InputNumberChanger from 'plugins/InputNumberChanger';

import {
  FontAwesomeIcon,
  FontAwesomeLayers,
  FontAwesomeLayersText,
} from '@fortawesome/vue-fontawesome';

import VueClipboard from 'vue-clipboard2';

// Require Froala Editor js file.
require('froala-editor/js/froala_editor.pkgd.min');

// Require Froala Editor css files.
require('froala-editor/css/froala_editor.pkgd.min.css');
require('font-awesome/css/font-awesome.css');
require('froala-editor/css/froala_style.min.css');

import VueFroala from 'vue-froala-wysiwyg';
import VueHead from 'vue-head';

require('slick-carousel/slick/slick.css');
require('slick-carousel/slick/slick-theme.css');
require('slick-carousel/slick/slick.min.js');

export {
  VueBar,
  SocialSharing,
  FacebookSdk,
  ExtendedColorPicker,
  VueToastr,
  FontAwesomeIcon,
  FontAwesomeLayers,
  FontAwesomeLayersText,
  VueClipboard,
  VueFroala,
  VueHead,
  InputNumberChanger,
};
