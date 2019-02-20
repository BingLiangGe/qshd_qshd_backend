import makeApi from './index';

const api = {
	surePay: '/benefit/shareBenefitSheet/execute',
	calculate: '/benefit/shareBenefitSheet/calculate',
	getSelectedIds: '/benefit/shareBenefitSheet/group',
	query: '/benefit/shareBenefitSheet/page',
	detail: '/benefit/shareBenefitSheet/detail',
	auditt: '/benefit/shareBenefitSheet/audit',
	reauditt: '/benefit/shareBenefitSheet/reaudit',
	billOrderListt: '/benefit/shareBenefitSheetOrder/list'
};

export const defaultData = {
	query: {
	  size: 20,
	  current: 1,
	}
  };

const services = makeApi(api);

const {
	surePay,
	calculate,
	getSelectedIds,
	query,
	detail,
	auditt,
	reauditt,
	billOrderListt,
} = services;

export {
	surePay,
	calculate,
	getSelectedIds,
	query,
	detail,
	auditt,
	reauditt,
	billOrderListt,
};
export default services;
