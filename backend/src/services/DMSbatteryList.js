
import makeApi from './index';
import axios from 'axios'; 
import { getVersion } from '../utils/request';

export const api = {
	query: '/device/device/dmsList',
	setOff: '/device/device/setOff',
};

export const defaultData = {
	size: 20,
	current: 1,
	asc: false,
	orderByField: 'utime',
	query: {}
};

const services = makeApi(api);

export default services;
