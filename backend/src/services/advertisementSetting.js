import makeApi from './index';

const api = {
	advertisementAdd: '/message/advertisementDisplay/add',
    advertisementDetail: '/message/advertisementDisplay/detail',
};


const services = makeApi(api);


const {
	advertisementAdd,
	advertisementDetail,
} = services;

export {
	advertisementAdd,
	advertisementDetail,
	api
};

export default services;
