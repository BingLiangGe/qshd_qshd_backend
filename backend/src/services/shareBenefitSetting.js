
import makeApi from './index';

export const defaultData = {
  query: {
    searchCount: true,
    openSort: true,
    isAsc: false,
    orderByField: 'utime',
    size: 10,
    current: 1
  }
};

const api = {
  shareBenefitLimitSetting: '/benefit/shareBenefitRuleModifyLimit/setting',
  shareBenefitLimitDetail: '/benefit/shareBenefitRuleModifyLimit/detail',
};

const services = makeApi(api);

const {
  shareBenefitLimitSetting: update,
  shareBenefitLimitDetail: detail,
} = services;

export {
  update, detail
};
