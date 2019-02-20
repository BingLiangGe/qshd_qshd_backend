import makeApi from './index';

export const defaultData = {
    query: {
      size: 20,
      current: 1,
      asc: false,
      orderByField: 'utime'
    }
};

const api = {
	  messageTemplateList: '/message/messageTemplate/list',
		messageTemplateAdd: '/message/messageTemplate/add',
		messageTemplateDetail: '/message/messageTemplate/detail',
		messageTemplateDelete: '/message/messageTemplate/delete',
		messageTemplateUpdate: '/message/messageTemplate/update',
};

const services = makeApi(api);

const {
	messageTemplateList: query,
	messageTemplateAdd: add,
  messageTemplateDetail: detail,
  messageTemplateDelete: del,
  messageTemplateUpdate: update
} = services;

export {
	query,
	detail,
  del,
  update,
  add,
};

export default services;