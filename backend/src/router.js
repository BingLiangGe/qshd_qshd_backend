import React from 'react';
import PropTypes from 'prop-types';
import { Router } from 'dva/router';
import App from './routes/app';
import Login from './routes/login';


const registerModel = (app, model) => {
	if (!(app._models.filter(m => m.namespace === model.namespace).length === 1)) {
		app.model(model);
	}
};

let pathChange = false;

const Routers = ({ history, app }) => {
	const routes = [
		{
			path: '/login',
			component: Login
		},
		{
			path: '/',
			component: App,
			getIndexRoute(nextState, cb) {
				pathChange = false;
				require.ensure([], require => {
					registerModel(app, require('./models/dashboard'));
					if (!pathChange) {
						cb(null, require('./routes/dashboard'));
					}
				}, 'dashboard');
			},
			childRoutes: [
				{
					path: 'dashboard',
					getComponent(nextState, cb) {
						pathChange = false;
						require.ensure([], require => {
							registerModel(app, require('./models/dashboard'));
							if (!pathChange) {
								cb(null, require('./routes/dashboard'));
							}
						}, 'dashboard');
					},
				},
				{
					path: 'orderList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/order'));
						}, 'order');
					},
				},
				{
					path: 'rechargeList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/recharge'));
							cb(null, require('./routes/recharge'));
						}, 'recharge');
					},
				},
				{
					path: 'messageList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/message'));
							cb(null, require('./routes/message'));
						}, 'message');
					},
				},
				{
					path: 'messageList/add',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/message'));
							cb(null, require('./routes/message/add'));
						}, 'message');
					},
				},
				{
					path: 'deviceList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/device'));
							registerModel(app, require('./models/serviceMode'));
							registerModel(app, require('./models/deviceLaunchArea'));
							cb(null, require('./routes/device'));
						}, 'device');
					},
				},
				{
					path: 'datapointList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/datapoint'));
							cb(null, require('./routes/datapoint'));
						}, 'datapoint');
					},
				},
				{
					path: 'alarmList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/alarm'));
							cb(null, require('./routes/alarm'));
						}, 'alarm');
					},
				},
				{
					path: 'alarmList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/alarm'));
							cb(null, require('./routes/alarm/detail'));// 上面已经包含
						}, 'alarm');
					},
				},
				{
					path: 'installedRule',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/installedRule'));
							cb(null, require('./routes/installedRule'));
						}, 'installedRule');
					},
				},
				{
					path: 'installedRule/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/installedRule'));
							cb(null, require('./routes/installedRule/detail'));
						}, 'installedRule');
					},
				},
				{
					path: 'installOrder',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/installOrder'));
							cb(null, require('./routes/installOrder'));
						}, 'installOrder');
					},
				},
				{
					path: 'installOrder/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/installOrder'));
							cb(null, require('./routes/installOrder/detail'));
						}, 'installOrder');
					},
				},
				{
					path: 'deviceMap',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/app'));
							cb(null, require('./routes/device/map'));
						}, 'device');
					},
				},
				{
					path: 'deviceList/import',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/device/import'));
						}, 'device');
					},
				},
				{
					path: 'deviceList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/device'));
							registerModel(app, require('./models/order'));
							registerModel(app, require('./models/serviceMode'));
							registerModel(app, require('./models/deviceLaunchArea'));
							cb(null, require('./routes/device/detail'));// 上面已经包含
						}, 'device');
					},
				},
				{
					path: 'sysUser',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							cb(null, require('./routes/sysUser'));
						}, 'sysUser');
					},
				},
				{
					path: 'sysRole',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							cb(null, require('./routes/sysRole'));
						}, 'sysRole');
					},
				},
				{
					path: 'sysPermission',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysPermission'));
							cb(null, require('./routes/sysPermission'));
						}, 'sysPermission');
					},
				},
				{
					path: 'sysConfig',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysConfig'));
							cb(null, require('./routes/sysConfig'));
						}, 'sysConfig');
					},
				},
				{
					path: 'productType',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/productType'));
							cb(null, require('./routes/productType'));
						}, 'productType');
					},
				},
				{
					path: 'productType/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/productType/detail'));// 上面已经包含
						}, 'productType');
					},
				},
				{
					path: 'productList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/productList'));
						}, 'productList');
					},
				},
				{
					path: 'productList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/device'));

							cb(null, require('./routes/productList/detail'));
						}, 'productList');
					},
				},
				{
					path: 'serviceMode',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/serviceMode'));
							cb(null, require('./routes/serviceMode'));
						}, 'serviceMode');
					},
				},
				{
					path: 'feeStandard',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/feeStandard'));
							cb(null, require('./routes/feeStandard'));
						}, 'feeStandard');
					},
				},
				{
					path: 'deviceLaunchArea',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceLaunchArea'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/deviceLaunchArea'));
						}, 'deviceLaunchArea');
					},
				},
				{
					path: 'deviceLaunchArea/:id/:self',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceLaunchArea'));
							registerModel(app, require('./models/device'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/deviceLaunchArea/detail'));
						}, 'deviceLaunchArea');
					},
				},
				{
					path: 'orderAnalysis',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/orderAnalysis'));
						}, 'dashboard');
					},
				},
				{
					path: 'userAnalysis',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/userAnalysis'));
						}, 'dashboard');
					},
				},
				{
					path: 'deviceAnalysis',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/deviceAnalysis'));
						}, 'dashboard');
					},
				},
				{
					path: 'operatorList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/operator'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/operator'));
						}, 'operator');
					},
				},
				{
					path: 'wxList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/wxList'));
							cb(null, require('./routes/wxList'));
						}, 'wxList');
					},
				},
				{
					path: 'wxList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/wxList'));
							registerModel(app, require('./models/order'));
							registerModel(app, require('./models/recharge'));
							cb(null, require('./routes/wxList/detail'));
						}, 'wxList');
					},
				},
				{
					path: 'wxBlackList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/wxList'));
							registerModel(app, require('./models/recharge'));
							cb(null, require('./routes/wxBlackList'));
						}, 'wxBlackList');
					},
				},
				{
					path: 'wxBlackList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/wxList'));
							cb(null, require('./routes/wxBlackList/detail'));
						}, 'wxBlackList');
					}
				},
				{
					path: 'operatorList/add',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/operator'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/operator/add'));
						}, 'operator');
					},
				},
				{
					path: 'operatorList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceLaunchArea'));
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/operator'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/operator/detail'));
						}, 'operator');
					},
				},
				{
					path: 'shareBenefitRule',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/shareBenefitRule'));
						}, 'operator');
					},
				},
				{
					path: 'shareBenefitRule/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/shareBenefitRule/detail'));
						}, 'operator');
					},
				},
				{
					path: 'feedback',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/feedback'));
							cb(null, require('./routes/feedback'));
						}, 'feedback');
					},
				},
				{
					path: 'feedback/:id/:mobile',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/feedback/detail'));
						}, 'feedback');
					},
				},
				{
					path: 'billList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/billList'));
							cb(null, require('./routes/billList'));
						}, 'billList');
					},
				},
				{
					path: 'billList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/billList'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/billList/detail'));
						}, 'billList');
					},
				},
				{
					path: 'device-group-controller',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceGroup'));
							registerModel(app, require('./models/device'));
							cb(null, require('./routes/deviceGroup'));
						}, 'deviceGroup');
					},
				},
				{
					path: 'device-group-controller/add/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceGroup'));
							registerModel(app, require('./models/device'));
							cb(null, require('./routes/deviceGroup/add'));
						}, 'deviceGroup');
					},
				},
				{
					path: 'agentList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/agent'));
							cb(null, require('./routes/agent'));
						}, 'agent');
					},
				},
				{
					path: 'agentList/add',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/agent'));
							cb(null, require('./routes/agent/add'));
						}, 'agent');
					},
				},
				{
					path: 'agentList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deviceLaunchArea'));
							registerModel(app, require('./models/sysRole'));
							registerModel(app, require('./models/agent'));
							cb(null, require('./routes/agent/detail'));
						}, 'agent');
					}
				},
				{
					path: 'cardList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/card/cardList'));
							cb(null, require('./routes/card'));
						}, 'card');
					}
				},
				{
					path: 'cardList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/card/cardDetail'));
							cb(null, require('./routes/card/detail'));
						}, 'card');
					}
				},
				{
					path: 'depositList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/deposit'));
							cb(null, require('./routes/deposit'));
						}, 'deposit');
					},
				},
				{
					path: 'depositList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/deposit/detail'));
						}, 'deposit');
					}
				},
				{
					path: 'rechargeSettings',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/rechargeSettings'));
							cb(null, require('./routes/rechargeSettings'));
						}, 'rechargeSettings');
					},
				},
				{
					path: 'workOrder',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/workOrder'));
							cb(null, require('./routes/workOrder'));
						}, 'workOrder');
					},
				},
				{
					path: 'workOrder/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/workOrder'));
							cb(null, require('./routes/workOrder/detail'));
						}, 'workOrder');
					},
				},
				{
					path: 'appUserList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							// registerModel(app, require('./models/rechargeSettings'));
							cb(null, require('./routes/appUserList'));
						}, 'appUserList');
					},
				},
				{
					path: 'appUserList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							// registerModel(app, require('./models/rechargeSettings'));
							cb(null, require('./routes/appUserList/detail'));
						}, 'appUserList');
					},
				},
				{
					path: 'maintainerList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/maintainerList'));
							cb(null, require('./routes/maintainerList'));
						}, 'maintainerList');
					},
				},
				{
					path: 'maintainerList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/maintainerList'));
							cb(null, require('./routes/maintainerList/detail'));
						}, 'maintainerList');
					},
				},
				{
					path: 'faultList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/fault'));
							cb(null, require('./routes/faultList'));
						}, 'faultList');
					},
				},
				{
					path: 'faultList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/fault'));
							cb(null, require('./routes/faultList/detail'));
						}, 'faultList');
					},
				},
				{
					path: 'appVersion',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/appVersion'));
							cb(null, require('./routes/newsManager/appVersion'));
						}, 'appVersion');
					},
				},
				{
					path: 'appVersion/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/appVersion'));
							cb(null, require('./routes/newsManager/appVersion/detail'));
						}, 'appVersion');
					},
				},
				{
					path: 'appAd',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/appAd'));
							cb(null, require('./routes/newsManager/appAd'));
						}, 'appAd');
					},
				},
				{
					path: 'appAd/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/appAd'));
							cb(null, require('./routes/newsManager/appAd/detail'));
						}, 'appAd');
					},
				},
				{
					path: 'alarmAnalysis',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/alarmAnalysis'));
						}, 'dashboard');
					},
				},
				{
					path: 'refund',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/refund'));
							cb(null, require('./routes/refund'));
						}, 'refund');
					},
				},
				{
					path: 'refund/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/refund'));
							cb(null, require('./routes/refund/detail'));
						}, 'refund');
					},
				},
				{
					path: 'refund/:id/:status',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/refund'));
							cb(null, require('./routes/refund/audit'));
						}, 'refund');
					},
				},
				{
					path: 'shareBenefitInfo',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/app'));
							cb(null, require('./routes/shareBenefitInfo'));
						}, 'shareBenefitInfo');
					},
				},
				{
					path: 'shareBenefitInfo/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/app'));
							registerModel(app, require('./models/shareBenefitInfo'));
							cb(null, require('./routes/shareBenefitInfo/detail'));
						}, 'shareBenefitInfo');
					},
				},
				{
					path: 'ShareBenefitSetting',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/shareBenefitSetting'));
						}, 'shareBenefitSetting');
					},
				},
				{
					path: 'abnormalOrder',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/abnormalOrder'));
							cb(null, require('./routes/abnormalOrder'));
						}, 'refund');
					},
				},
				{
					path: 'abnormalOrder/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/abnormalOrder'));
							cb(null, require('./routes/abnormalOrder/detail'));
						}, 'refund');
					},
				},
				{
					path: 'setting',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/app'));
							cb(null, require('./routes/setting'));
						}, 'setting');
					},
				},
				{
					path: 'messageAlarm',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/messageAlarm'));
							cb(null, require('./routes/messageAlarm'));
						}, 'messageAlarm');
					},
				},
				{
					path: 'cardCoupons',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/cardCoupons'));
							cb(null, require('./routes/cardCoupons'));
						}, 'cardCoupons');
					},
				},
				{
					path: 'cardCoupons/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/cardCoupons'));
							cb(null, require('./routes/cardCoupons/detail'));
						}, 'cardCoupons');
					},
				},
				{
					path: 'advertisement',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/advertisementSetting'));
						}, 'advertisement');
					},
				},
				// boliwei项目特有
				{
					path: 'batteryList',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/batteryList'));
							cb(null, require('./routes/batteryList'));
						}, 'batteryList');
					},
				},
				{
					path: 'batteryList/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/batteryList'));
							registerModel(app, require('./models/order'));
							cb(null, require('./routes/batteryList/detail'));
						}, 'batteryList');
					},
				},
				{
					path: 'batteryStation',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/batteryStation'));
							cb(null, require('./routes/batteryStation'));
						}, 'batteryStation');
					},
				},
				{
					path: 'batteryStation/:id',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							registerModel(app, require('./models/batteryStation'));
							cb(null, require('./routes/batteryStation/detail'));
						}, 'batteryStation');
					},
				},

				{
					path: '*',
					getComponent(nextState, cb) {
						require.ensure([], require => {
							cb(null, require('./routes/error'));
						}, 'error');
					},
				},
			],
		}
	];

	return <Router history={history} routes={routes} onUpdate={() => pathChange = true} />;
};

Routers.propTypes = {
	history: PropTypes.object,
	app: PropTypes.object,
};

export default Routers;
