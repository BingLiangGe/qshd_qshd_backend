import axios from 'axios';
import { getVersion } from '../utils/request';
import makeApi from './index';

export const api = {
  queryAgent: '/device/cabinet/isAgent',
	query: '/sys/sysUser/getListByPage',
	create: '/sys/sysUser/add',
	remove: '/sys/sysUser/delete',
	update: '/sys/sysUser/update',
	getMenu: '/sys/sysUser/menu',
	getDeatil: '/sys/sysUser/detail',
	updateInfo: '/sys/sysUser/updateInfoPersonal',
	reset: '/sys/sysUser/resetPwd',
	sendVerificationCode: '/sys/sysUser/messageAuthenticationCode',
	forgetReset: '/sys/sysUser/forgetPassword',
	uploadLogo: '/sys/file/upload',
    getUserRelationData: '/doc/getbusiness', //(工单)类型、故障、服务商下拉框
    getLowerleveldepartment: '/doc/departmen/lowerleveldepartment', //(工单)根据上级部门返回下级部门 （创建部门上级部门下拉框）
    getTreeData: '/doc/departmen/departmenttree', //部门树/部门 + 人员树
};

const services = makeApi(api);

// 上传系统头像
services.uploadLogo = async function uploadLogo(file, onDownloadProgress) {
	console.log(api.uploadLogo);
	const data = new FormData();
	data.append('file', file, file.name);
	const res = await axios.post(api.uploadLogo, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
	return res.data;
};

const {
	query,
	create,
	remove,
	update,
	getMenu,
	getDeatil,
	updateInfo,
	reset,queryAgent,
	sendVerificationCode,
	forgetReset,
    getUserRelationData,
    getLowerleveldepartment,
    getTreeData,
} = services;

export {
	query,
	create,
	remove,queryAgent,
	update,
	getMenu,
	getDeatil,
	updateInfo,
	reset,
	sendVerificationCode,
	forgetReset,
    getUserRelationData,
    getLowerleveldepartment,
    getTreeData,
};
export default services;
