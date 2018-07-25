import makeApi from './index';

export const api = {
	getUserPanel: '/panel/main',
	getPanel: '/panel/edit',
	update: '/panel/update'
};

const services = makeApi(api);

const {
	getUserPanel,
	getPanel,
	update,
} = services;

export {
	getUserPanel,
	getPanel,
	update,
};
export default services;
