
import { getDeviceBoard } from '../../services/analysis';

const historyTypes = [
  {
    itemId: 121,
    type: 'device',
    name: '总押金用户',
    dataKey: 'allCount',
    query: getDeviceBoard,
  }
];

export default historyTypes;
