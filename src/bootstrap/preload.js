import store from 'store';

import {
  getUrlParameter,
  removeURLParameter,
} from 'utils/utils';

window.pageId = getUrlParameter('page');

if (getUrlParameter('exitUrl')) {
  window.localStorage.setItem('exitUrl', getUrlParameter('exitUrl'));
}

if (getUrlParameter('token')) {
  window.localStorage.setItem('token', getUrlParameter('token'));
}

removeURLParameter('token');
removeURLParameter('exitUrl');

window.hasUnsavedChanges = false;

window.onbeforeunload = (e) => {
  const confMsg = 'The changes you\'ve made will be lost if you leave page.';
  if (window.hasUnsavedChanges) {
    e.returnValue = confMsg;
    return confMsg;
  }
};

// Guides hotkeys
window.onkeydown = (e) => {
  if (!e.altKey) return;


  switch (e.keyCode) {
    case 'G'.charCodeAt(0): store.dispatch('toggleGuides'); e.preventDefault(); break;
    case 'S'.charCodeAt(0): store.dispatch('updateGuides', 'container'); e.preventDefault(); break;
    case 'R'.charCodeAt(0): store.dispatch('updateGuides', 'row'); e.preventDefault(); break;
    case 'C'.charCodeAt(0): store.dispatch('updateGuides', 'column'); e.preventDefault(); break;
    case 'E'.charCodeAt(0): store.dispatch('updateGuides', 'component'); e.preventDefault(); break;
    default: break;
  }
};
