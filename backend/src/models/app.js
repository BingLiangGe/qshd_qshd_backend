import { query } from '../services/app';
import { routerRedux, browserHistory } from 'dva/router';
import { message } from 'antd';
import { parse } from 'qs';
import { config } from '../configs';
import { getMenu, queryAgent } from '../services/sysUser';
import { query as proQuery } from '../services/product';
import { isSuccess } from '../configs/error';

const { prefix } = config;

function createPermissionsMap (permissions) {
	const map = new Map()
	for(const item of permissions) {
		if (item.uri) {
			map.set(item.uri, item)
		} else {
			return map
		}
	}
}

export default {
	namespace: 'app',
	state: {
		agentFlag: false,
		user: {},
		menuPopoverVisible: false,
		siderFold: localStorage.getItem(`${prefix}siderFold`) === 'true',
		darkTheme: localStorage.getItem(`${prefix}darkTheme`) === 'true',
		isNavbar: document.body.clientWidth < 769,
		navOpenKeys: JSON.parse(localStorage.getItem(`${prefix}navOpenKeys`)) || [],
		selectedKeys: JSON.parse(localStorage.getItem(`${prefix}selectedKeys`)) || [],
		menu: [],
		settingVisible: false,
		theme: config.defaultTheme,
		showInHeader: [],
		productId: '',
		productName: '',
		secondBread: '',
	},
	subscriptions: {

		setup({ dispatch }) {
			dispatch({ type: 'init', payload: {} });
			let tid;
			window.onresize = () => {
				clearTimeout(tid);
				tid = setTimeout(() => {
					dispatch({ type: 'changeNavbar' });
				}, 300);
			};
		},

	},
	effects: {


		*queryAgent({ payload, isLogin }, { call, put }) {
			const res = yield call(queryAgent, "");
			if (isSuccess(res)) {
				yield put({
					type: 'app/agentFlag',
					payload: res.data
				});
				if (!isLogin) return;
				yield put({ type: 'login/hideLoginLoading' });
				if (res.data) {
				} else {
					message.warning('您当前没有任何页面权限');
				}
			}
		},

		*query({ payload }, { call, put }) {
			const data = yield call(query, parse(payload));
			if (isSuccess(data)) {
				const permissionsMap = createPermissionsMap(data.data.permissions)
				yield put({
					type: 'querySuccess',
					payload: {...data.data, permissionsMap},
				});
			} else {
				yield put({ type: 'login/hideLoginLoading' });
				data.code === "401" && message.error('您当前没有登录权限-个人信息');
				throw data;
			}
		},

		*logout({ payload }, { call, put }) {
			// 清除token
			window.localStorage.setItem('access_token', '');
			localStorage.setItem(`${prefix}navOpenKeys`, JSON.stringify([]));
			localStorage.setItem(`${prefix}selectedKeys`, JSON.stringify([]));
			window.location = '/login';
		},

		*changeNavbar({ payload }, { put, select }) {
			const { app } = yield (select(_ => _));
			const isNavbar = document.body.clientWidth < 769;
			if (isNavbar !== app.isNavbar) {
				yield put({ type: 'handleNavbar', payload: isNavbar });
			}
		},

		*getMenu({ payload, isLogin }, { call, put }) {
			const res = yield call(getMenu, payload);
			if (isSuccess(res)) {
				yield put({
					type: 'app/menu',
					payload: res.data
				});
				if (!isLogin) return;
				yield put({ type: 'login/hideLoginLoading' });
				if (res.data && res.data.length) {
					const home = res.data.find(m => m.router === '/dashboard') || res.data[0];

					localStorage.setItem(`${prefix}selectedKeys`, JSON.stringify([`${home.id}`])); // 默认选中首页
					yield put({
						type: 'handleSelectKeys',
						payload: { selectedKeys: [`${home.id}`] }
					});

					yield put(routerRedux.push(home.router));
				} else {
					message.warning('您当前没有任何页面权限');
				}
			}
		},

		*getProduct({ payload, isLogin }, { call, put }) {
			const res = yield call(proQuery, payload || {});
			if (isSuccess(res)) {
				yield put({
					type: 'set',
					productId: res.data && res.data.records && res.data.records[0] && res.data.records[0].id || '',
					productName: res.data && res.data.records && res.data.records[0] && res.data.records[0].name || '',
				});
			}
		},

		*setting() {
			browserHistory.push('/setting');
		},

		*info() {
			browserHistory.push('/shareBenefitInfo');
		},

		*init({ payload, isLogin }, { put }) {
			yield put({ type: 'query', isLogin });// 获取用户信息
			yield put({ type: 'getProduct', isLogin });// 获取产品列表
			yield put({ type: 'getMenu', isLogin });// 获取用户菜单`
			yield put({ type: 'queryAgent', isLogin });// 获取判断用户是否是代理商
		}
	},
	reducers: {
		querySuccess(state, { payload: user }) {
			return {
				...state,
				user,
			};
		},

		switchSider(state) {
			localStorage.setItem(`${prefix}siderFold`, !state.siderFold);
			return {
				...state,
				siderFold: !state.siderFold,
			};
		},

		switchTheme(state) {
			localStorage.setItem(`${prefix}darkTheme`, !state.darkTheme);
			return {
				...state,
				darkTheme: !state.darkTheme,
			};
		},

		switchMenuPopver(state) {
			return {
				...state,
				menuPopoverVisible: !state.menuPopoverVisible,
			};
		},

		handleNavbar(state, { payload }) {
			return {
				...state,
				isNavbar: payload,
			};
		},

		handleNavOpenKeys(state, { payload: navOpenKeys }) {
			return {
				...state,
				...navOpenKeys,
			};
		},

		handleSelectKeys(state, { payload: selectedKeys }) {
			return {
				...state,
				...selectedKeys,
			};
		},

		agentFlag(state, { payload }) {
			return {
				...state,
				agentFlag: payload,
			};
		},

		menu(state, { payload }) {
			return {
				...state,
				menu: payload,
			};
		},
		// setting(state) {
		// 	return { ...state, settingVisible: !state.settingVisible };
		// },

		showInHeader(state, { showInHeader }) {
			return { ...state, showInHeader };
		},

		showSecondBread(state, { secondBread }) {
			return { ...state, secondBread };
		},

		set(state, { type, ...other }) {
			return { ...state, ...other };
		}
	},
};
