import {Http} from 'bootstrap/http';

export default {
  // Page saving
  savePage(pageId, data, callback, fcallback) {
    Http.put('pages/' + pageId, {
      settings: JSON.stringify(data),
    }).then((response) => {
      callback(response.data);
    }).catch(() => {
      fcallback();
    });
  },
  // Save Section as Template
  saveSection(store, sectionName, callback, fcallback) {
    Http.post('sections', {
      settings: JSON.stringify(store),
      name: sectionName,
    }).then((responce) => {
      callback(responce.data);
    }).catch(() => {
      fcallback();
    });
  },
  // User
  getAutoresponderLists(account, callback, fcallback) {
    Http.post(
      'autoresponder/list',
      {
        token: window.localStorage.getItem('token'),
        id: account,
      }
    ).then(
      (response) => {
        callback(response.data);
      }
    ).catch(
      (error) => {
        fcallback(error);
      }
    );
  },
  subscribe(data, callback, fcallback) {
    Http.post('autoresponder/subscribe', data)
      .then((responce) => {
        callback(responce);
      })
      .catch((error) => {
        if (fcallback) fcallback(error);
      });
  },
};
