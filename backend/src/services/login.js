import makeApi from './index';

const api = {
	login: '/sys/sysUser/login',
	sendVerificationCode: '/sys/sysUser/messageAuthenticationCode',
	forgetReset: '/sys/sysUser/forgetPassword',
};

const services = makeApi(api);

const {
	login,
	sendVerificationCode,
	forgetReset
} = services;

export {
	login,
	sendVerificationCode,
	forgetReset
};
export default services;
