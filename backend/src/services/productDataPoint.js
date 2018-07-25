/**
 * 数据点相关
 */
import makeApi from './index';


export const defaultData = {
	query: {
		searchCount: true,
		openSort: true,
		isAsc: false,
		orderByField: 'ctime',
		size: 1000
	}
};

const api = {
	syncDataPoint: '/product/product/sync'
};

const services = makeApi(api);

const {
	queryList,
	syncDataPoint,
} = services;

export {
	queryList,
	syncDataPoint,
};
export default services;
