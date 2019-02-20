import makeApi from './index';

export const api = {
  list: '/install/installFeeOrder/list',
  detail: '/install/installFeeOrder/detail',
};

export const defaultData = {
  query: {
    size: 20,
    current: 1,
  }
};

const services = makeApi(api);

const {
  list,
  detail,
} = services;

export {
  list,
  detail,
};
export default services;

