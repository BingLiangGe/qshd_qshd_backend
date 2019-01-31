import makeApi from './index';
import { request } from '../configs';

export const defaultData = {
	current: 1,
	size: 20,
};

export const api = {
	query: '/app/notice/getNoticePage',
	addNotice: '/app/notice/addNotice',
	editNotice: '/app/notice/updateNotice',
	deleteNotice: '/app/notice/deleteNotice',
};


const services = makeApi(api);

const {
	query,
	addNotice,
	editNotice,
	deleteNotice,
} = services;

export {
	query,
	addNotice,
	editNotice,
	deleteNotice,
};
export default services;
