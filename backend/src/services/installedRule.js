import makeApi from './index';

export const api = {
  add: '/install/installFeeRule/add',
  link: '/install/installFeeRule/link',
  edit: '/install/installFeeRule/edit',
  list: '/install/installFeeRule/list',
  del: '/install/installFeeRule/delete',
  unlink: '/install/installFeeRule/unlink',
  detail: '/install/installFeeRule/detail',
  agent: '/install/installFeeRule/agentList',
  operator: '/install/installFeeRule/operatorList',
  agentListForLink: '/install/installFeeRule/agentListForLink',
  operatorListForLink: '/install/installFeeRule/operatorListForLink',
};

export const defaultData = {
  query: {
    size: 20,
    current: 1,
  }
};

const services = makeApi(api);

const {
  add,
  del,
  list,
  link,
  edit,
  agent,
  detail,
  unlink,
  operator,
  agentListForLink,
  operatorListForLink,
} = services;

export {
  del,
  list,
  add,
  link,
  edit,
  agent,
  detail,
  unlink,
  operator,
  agentListForLink,
  operatorListForLink,
};
export default services;

