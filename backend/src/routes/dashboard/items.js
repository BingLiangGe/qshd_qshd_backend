/**
 * 首页items与组件对应map
 */

import DeviceNewTrendLine from '../deviceAnalysis/charts/newTrendLine';
import DeviceActiveTrendLine from '../deviceAnalysis/charts/activeTrendLine';
import DeviceUsePercentTrendLine from '../deviceAnalysis/charts/usePercentTrendLine';
import DeviceMapChart from '../deviceAnalysis/charts/mapChart';
import DeviceRank from '../deviceAnalysis/charts/deviceRank';

import UserNewTrendLine from '../userAnalysis/charts/newTrendLine';
import UserActiveTrendLine from '../userAnalysis/charts/activeTrendLine';
import UserTotalTrendLine from '../userAnalysis/charts/totalTrendLine';
import UserMapChart from '../userAnalysis/charts/mapChart';
import UserRank from '../userAnalysis/charts/userRank';
import UserSexAnalysis from '../userAnalysis/charts/userSexAnalysis';
import UserTimesAnalysis from '../userAnalysis/charts/userTimesAnalysis';

import OrderLineChart from '../orderAnalysis/baseChart';

const items = [
	{
		itemId: 16,
		component: DeviceMapChart,
		type: 'device',
		name: '设备地区分布'
	},
	{
		itemId: 17,
		component: DeviceRank,
		type: 'device',
		name: '设备地区分布排行'
	},
	{
		itemId: 18,
		component: DeviceNewTrendLine,
		type: 'device',
		name: '新增设备上线趋势'
	},
	{
		itemId: 19,
		component: DeviceActiveTrendLine,
		type: 'device',
		name: '设备活跃趋势'
	},
	{
		itemId: 20,
		component: DeviceUsePercentTrendLine,
		type: 'device',
		name: '设备订单率趋势'
	},


	{
		itemId: 22,
		component: UserMapChart,
		type: 'user',
		name: '用户地区分布'
	},
	{
		itemId: 23,
		component: UserRank,
		type: 'user',
		name: '用户地区分布排行'
	},
	{
		itemId: 24,
		component: UserSexAnalysis,
		type: 'user',
		name: '用户性别占比'
	},
	{
		itemId: 25,
		component: UserTimesAnalysis,
		type: 'user',
		name: '使用次数占比'
	},
	{
		itemId: 26,
		component: UserNewTrendLine,
		type: 'user',
		name: '新增用户趋势'
	},
	{
		itemId: 27,
		component: UserActiveTrendLine,
		type: 'user',
		name: '活跃用户趋势'
	},
	{
		itemId: 28,
		component: UserTotalTrendLine,
		type: 'user',
		name: '用户总数趋势'
	},


	{
		itemId: 29,
		component: OrderLineChart,
		type: 'order',
		name: '订单金额',
		title: '订单金额',
		dataKey: 'orderAmount',
		percentKey: '金额增长率',
		unit: '元'
	},
	{
		itemId: 30,
		component: OrderLineChart,
		type: 'order',
		name: '订单数量',
		title: '订单数量',
		dataKey: 'orderCount',
		percentKey: '数量增长率',
		unit: '单',
	},
];

export default items;
