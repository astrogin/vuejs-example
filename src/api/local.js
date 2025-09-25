import axios from 'axios';

const cache = {};

export function loadJson(name, callback, fcallback) {
  if (cache.hasOwnProperty(name)) {
    callback(cache[name]);
  } else {
    axios.get('/src/storage/' + name + '.json')
      .then((responce) => {
        cache[name] = responce.data;
        callback(cache[name]);
      })
      .catch((error) => {
        if (fcallback) fcallback(error);
      });
  }
}
