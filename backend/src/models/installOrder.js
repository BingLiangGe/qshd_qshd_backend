// import { query, detail } from '../services/charityBill';
// import { orderList } from '../services/serviceEvalustion';
import basicModel from './basic';
import { list, detail } from '@s/installOrder';

export default basicModel({
  namespace: 'installOrder',
  state: {
    searchKey: '',
  },
  effects: {},
}, list, 1, 1, 1, detail);
