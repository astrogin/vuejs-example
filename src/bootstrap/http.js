import axios from 'axios';

const config = {
  baseURL: process.env.BASE_API_URL,
  headers: {
    Authorization: `Bearer ${window.localStorage.getItem('token')}`,
    'X-Requested-With': 'XMLHttpRequest',
    'X-Requested-By': 'iGloo-builder/',
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
};

const authRedirect = () => {
  // window.localStorage.setItem('token', false);
  window.location = `${process.env.DB_URL}my-funnels`;
};

const Http = axios.create(config);

Http.interceptors.response.use(response => response, (error) => {
  switch (error.response.status) {
    case 401: authRedirect();
      break;
    case 403: authRedirect();
      break;
    case 404: authRedirect();
      break;
    default: break;
  }
  return Promise.reject(error);
});

export {
  Http,
  config,
  authRedirect,
};
