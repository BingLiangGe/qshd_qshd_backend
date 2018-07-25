/**
 * 充值卡
 */
import axios from 'axios';
import makeApi from './index';

const api = {
	querybase: '/user/userChargeCard/list',
	open: '/user/userChargeCard/enable',
	close: '/user/userChargeCard/disable',
	queryDetail: '/user/userChargeCard/detail',
	queryOrderList: '/user/userChargeCard/orders',
	queryChargeList: '/user/userChargeCard/chargeRecords',
	queryOperateList: '/user/userChargeCard/operateRecords',
	cardUpload: '/user/userChargeCard/upload'
};

const services = makeApi(api);

// 导入充值卡
services.importCard = async function importCard(file, onDownloadProgress) {
	const data = new FormData();
	data.append('file', file, file.name);
	const res = await axios.post(api.cardUpload, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token')
		}
	});
	return res.data;
};

const {
	querybase,
	open,
	close,
	queryDetail,
	queryOrderList,
	queryChargeList,
	queryOperateList,
	importCard
} = services;

export {
	querybase,
	open,
	close,
	queryDetail,
	queryOrderList,
	queryChargeList,
	queryOperateList,
	importCard
};
export default services;
