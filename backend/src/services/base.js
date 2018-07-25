/**
 * 基础数据接口
 */
import makeApi from './index';

const api = {
	queryArea: '/China/chinaArea/area'
};

const services = makeApi(api);

const {
	queryArea,
} = services;

export {
	queryArea,
};
export default services;
