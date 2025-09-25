import _merge from 'lodash.merge';
import _mapValues from 'lodash.mapvalues';
import _isUndefined from 'lodash.isundefined';

import {string as toStyleString} from 'to-style';

function isAppStatic(topLevelElement) {
  return topLevelElement.hasClass('static');
}

export function hoverHack($) {
  $('document').ready(function() {
    // Col hover
    $('#app, #page-dc').on('mouseover', 'div.b-column-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-column'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-column-wr');
        el.find('.b-column__controls').stop().show();
        el.find('.btn-add-object.col-add').stop().show();

        $('.b-row__controls,' +
          '.btn-add-object.container-add,' +
          '.btn-add-object.row-add').stop().hide();
      }
    });
    $('#app, #page-dc').on('mouseleave', 'div.b-column-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-column'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-column-wr');
        el.find('.b-column__controls').stop().hide();
        el.find('.btn-add-object.col-add').stop().hide();
      }
    });

    // Element hover
    $('#app, #page-dc').on('mouseover', 'div.b-component-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-component'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-component-wr');
        el.find('.b-component-wrapper__controls').stop().show();

        $('.b-column__controls,' +
          '.b-row__controls,' +
          '.btn-add-object').stop().hide();
      }
    });
    $('#app, #page-dc').on('mouseleave', 'div.b-component-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-component'))
          && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-component-wr');
        el.find('.b-component-wrapper__controls').stop().hide();
        el.find('.btn-add-object').stop().hide();
      }
    });

    // Row hover
    $('#app, #page-dc').on('mouseover', 'div.b-row-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-row'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-row-wr');
        el.find('.b-row__controls').stop().show();
        el.find('.btn-add-object.row-add').stop().show();
        $('.b-column__controls,' +
          '.b-column .btn-add-object,' +
          '.b-container__controls,' +
          '.btn-add-object.container-add').stop().hide();
      }
    });
    $('#app, #page-dc').on('mouseleave', 'div.b-row-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-row'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-row-wr');
        el.find('.b-row__controls').stop().hide();
        el.find('.btn-add-object').stop().hide();
      }
    });

    // Container hover
    $('#app, #page-dc').on('mouseover', 'div.b-container-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-container'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-container-wr');
        el.find('.b-container__controls').stop().show();
        el.find('.btn-add-object.container-add').stop().show();

        $('.b-column__controls,' +
          '.b-column .btn-add-object,' +
          '.b-row__controls,' +
          '.b-row .btn-add-object').stop().hide();
      }
    });
    $('#app, #page-dc').on('mouseleave', 'div.b-container-wr', function(event) {
      if (($('#app-lvl-1').hasClass('s-free') ||
          $('#app-lvl-1').hasClass('s-container'))
        && !isAppStatic($('#app-lvl-1'))) {
        event.stopPropagation();
        let el = $(event.target).closest('.b-container-wr');
        el.find('.b-container__controls').stop().hide();
        el.find('.btn-add-object.container-add').stop().hide();
      }
    });
  });
}


export function styleObjectToString(data) {
  return toStyleString(data);
}

export function getBackground(data, isShortReturn) {
  switch (data['type']) {
    case 'none':
      return {};
    case 'color':
      return (!isShortReturn) ? {
        'background-color': data['color'],
      } : data['color'];
    case 'gradient':
      if (data['gradient_color_direction'] === 'horizontal') {
        return (!isShortReturn) ? {
          'background': 'linear-gradient(to right, ' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)',
        } : 'linear-gradient(to right, ' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)';
      }
      if (data['gradient_color_direction'] === 'vertical') {
        return (!isShortReturn) ? {
          'background': 'linear-gradient(' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)',
        } : 'linear-gradient(' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)';
      }
      if (data['gradient_color_direction'] === 'radial') {
        return (!isShortReturn) ? {
          'background': 'radial-gradient(at center center, ' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)',
        } : 'radial-gradient(at center center, ' + data['gradient_color_first'] + ' 0%, ' + data['gradient_color_second'] + ' 100%)';
      }
      break;
    case 'image':
      if (isShortReturn) {
        return 'url(' + data['image'] + ')';
      }

      return {
        'background-image': 'url(' + data['image'] + ')',
        'background-size': data['image_fit'],
        'background-repeat': data['image_repeat'],
        'background-position': data['image_position'],
        'background-color': (data['color'] !== '') ? data['color'] : '',
      };
    default:
      return {};
  }
}
export function getWidth(data, isShortReturn) {
  switch (data['type']) {
    case 'full':
      return (!isShortReturn) ? {
        'width': '100%',
      } : '100%';
    case 'custom':
      return (!isShortReturn) ? {
        'width': data['custom'] + 'px',
      } : data['custom'] + 'px';
  }
}
export function getHeight(data) {
  switch (data['type']) {
    case 'full':
      return {
        'height': '100vh',
      };
    case 'custom':
      return {
        'height': data['custom'] + 'vh',
      };
  }
}

export function getInlineStyles(data) {
  let styles = _mapValues(data, function(value, rule) {
    if ((rule.indexOf('padding') !== -1) ||
      (rule.indexOf('margin') !== -1)) {
      return value + 'px';
    }

    if (rule === 'box-shadow') {
      return value.color + ' ' +
        value.horizontal + 'px ' +
        value.vertical + 'px ' +
        value.blur + 'px';
    }
    if (rule === 'text-shadow') {
      return value.color + ' ' +
        value.horizontal + 'px ' +
        value.vertical + 'px ' +
        value.blur + 'px';
    }
    if ((rule === 'border-radius') && (typeof value === 'object')) {
      return value['all'] + 'px ';
    }
    if ((rule === 'border-radius') && (typeof value === 'number')) {
      return value + 'px';
    }
    if (rule === 'border-width') {
      return value['all'] + 'px ';
    }
    if (rule === 'letter-spacing') {
      return value + 'px';
    }
    if (rule === 'font-size') {
      return value + 'px';
    }
    if (rule === 'line-height') {
      return value + '%';
    }
    if (rule === 'border-top-width') {
      return value + 'px';
    }
    if (rule === 'width') {
      return value + 'px';
    }
    if (rule === 'max-width') {
      return value + '%';
    }
    if (rule === 'height') {
      return value + 'px';
    }
    return value;
  });

  let background = !_isUndefined(data['background']) ?
    getBackground(data['background']) : {};


  return _merge(styles, background);
}


export function getScrollBarWidth() {
  if (document.documentElement.scrollHeight <=
      document.documentElement.clientHeight) {
    return 0;
  }

  let inner = document.createElement('p');
  inner.style.width = '100%';
  inner.style.height = '200px';

  let outer = document.createElement('div');
  outer.style.position = 'absolute';
  outer.style.top = '0px';
  outer.style.left = '0px';
  outer.style.visibility = 'hidden';
  outer.style.width = '200px';
  outer.style.height = '150px';
  outer.style.overflow = 'hidden';
  outer.appendChild(inner);

  document.body.appendChild(outer);
  let w1 = inner.offsetWidth;
  outer.style.overflow = 'scroll';
  let w2 = inner.offsetWidth;
  if (w1 === w2) w2 = outer.clientWidth;

  document.body.removeChild(outer);

  return (w1 - w2);
}

export function getUrlParameter(name) {
  name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
  let regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
  let results = regex.exec(location.search);
  return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

export function removeURLParameter(parameter) {
  let url = document.location.href;
  let urlparts = url.split('?');

  if (urlparts.length >= 2) {
    let urlBase = urlparts.shift();
    let queryString = urlparts.join('?');

    let prefix = encodeURIComponent(parameter) + '=';
    let pars = queryString.split(/[&;]/g);
    for (let i = pars.length; i-- > 0;) {
      if (pars[i].lastIndexOf(prefix, 0) !== -1) {
        pars.splice(i, 1);
      }
    }
    url = urlBase + '?' + pars.join('&');
    window.history.pushState('', document.title, url);
  }
  return url;
}


export function formatCurrentDate() {
  let d = new Date();
  let month = '' + (d.getMonth() + 1);
  let day = '' + d.getDate();
  let year = d.getFullYear();

  if (month.length < 2) {
    month = '0' + month;
  }

  if (day.length < 2) {
    day = '0' + day;
  }

  return year + month + day;
}

export function randomIdFromDate() {
  // Generate library id from date
  // https://stackoverflow.com/questions/32649704/how-to-generate-hash-from-timestamp
  return (+new Date).toString(36);
}

export function styleObjectToCss(style) {
  let styleTemp = Object.assign({}, style);
  for (let key in styleTemp) {
    if (key === 'fontSize' ||
        key === 'lineSpacing' ||
        key === 'letterSpacing') {
      styleTemp[key] = styleTemp[key] + 'px';
    }
  }
  return styleTemp;
}

export function getIdFromYouTubeUrl(url) {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match&&match[7].length===11) ? match[7] : false;
}

export function buildYouTubeUrl(url, controls, title) {
  let link = 'http://www.youtube.com/embed/';
  const id = getIdFromYouTubeUrl(url);

  link += id + '?';
  link += 'controls=' + (controls ? 2 : 0) + '&';
  link += 'showinfo=' + (title ? 1 : 0);

  return link;
}

export function buildPagePreviewUrl() {
  let url = process.env.PREVIEW_URL;

  if (typeof window.pageObject !== 'undefined') {
    url = url + window.pageObject.id;
    if (window.pageObject.code) {
      url += '?c=' + window.pageObject.code;
    }
    return url;
  } else {
    return false;
  }
}

export function textAlignToJustifyContent(textAlign) {
  switch (textAlign) {
    case 'left':
      return 'flex-start';
    case 'right':
      return 'flex-end';
    case 'center':
      return 'center';
    default:
      return 'center';
  }
}
