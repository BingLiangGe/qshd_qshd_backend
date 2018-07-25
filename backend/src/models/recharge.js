import { query } from '../services/recharge';
import createModel from './base';

export default createModel({
	namespace: 'recharge',
	state: {},
	subscriptions: {},
	effects: {}
}, query);
