import makeApi from './index';

export const defaultData = {
  query: {
    size: 20,
    current: 1,
  }
};

export const api = {
  query: '/company/companyUser/listuser',
  detail: '/user/detail',
  movein: '/user/moveIn',
  moveout: '/user/moveOut'
};

const services = makeApi(api);

const {
  query,
  detail,
  movein,
  moveout,
} = services;

export {
  query,
  detail,
  movein,
  moveout,
};
export default services;
/**
 * Created by home on 2018/9/20.
 */
