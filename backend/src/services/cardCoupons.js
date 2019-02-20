import makeApi from './index';

const api = {
  cardCouponsList: '/card/card/list',
  cardCouponsAsync: '/card/card/sync',
  cardCouponsAsyncStatus: '/card/card/sync/status',
  cardCouponsDispatch: '/card/card/dispatch',
  cardCouponsInfo: '/card/card/dispatch/info',
  cardCouponsDetail: '/card/card/detail',
  cardCouponsCover: '/card/card/cover/upload',
};

export const defaultData = {
  query: {
    size: 20,
    current: 1,
    //   asc: false,
    //   orderByField: 'utime'
  }
};

const services = makeApi(api);

const {
  cardCouponsList: query,
  cardCouponsAsync: sync,
  cardCouponsAsyncStatus: syncStatus,
  cardCouponsDispatch,
  cardCouponsInfo: getInfo,
  cardCouponsDetail: detail,
} = services;

export {
  query,
  detail,
  cardCouponsDispatch,
  getInfo,
  sync,
  syncStatus,
  api,
};

export default services;
