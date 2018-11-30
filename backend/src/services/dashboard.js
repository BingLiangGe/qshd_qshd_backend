import makeApi from './index';

export const api = {
	getUserPanel: '/panel/main',
	getPanel: '/panel/edit',
	update: '/panel/update',
  getYesterday:'/stat/statUserWidget/getYesterday',
  getLastWeek:'/stat/statUserWidget/getLastWeek',
  getLastMonth:'/stat/statUserWidget/getLastMonth',
};

const services = makeApi(api);

const {
	getUserPanel,
	getPanel,
	update,
  getYesterday,
  getLastWeek,
  getLastMonth,
} = services;

export {
	getUserPanel,
	getPanel,
	update,
  getYesterday,
  getLastWeek,
  getLastMonth,
};
export default services;
