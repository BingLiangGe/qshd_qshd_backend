/**
 * 基础数据接口
 */
import makeApi from './index';

const api = {
	queryArea: '/China/chinaArea/area',
	queryStreetArea: '/China/chinaArea/getAreas',
};

const services = makeApi(api);

const {
	queryArea,
	queryStreetArea,
} = services;

export {
	queryArea,
	queryStreetArea,
};
export default services;
