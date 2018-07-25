/**
 * 警告表格
 */
import _ from 'lodash';
import { getAlarmStatus } from '../../utils/util';
import { queryAlarmDetailList } from '../../services/alarm';
import MyTable from '../../components/table';


const columns = [
	{
		title: '报警名称',
		dataIndex: 'deviceAlarmName',
		key: 'deviceAlarmName'
	},
	{
		title: '报警发送时间',
		dataIndex: 'deviceMac',
		key: 'deviceMac',
	},
	{
		title: '故障状态',
		render: (text, record) => getAlarmStatus(record.status),
		key: 'alarmType'
	},
	{
		title: '修复时间',
		dataIndex: 'deviceName',
		key: 'deviceName'
	}
];

class AlarmTable extends MyTable {
	columns = columns

	merge() {
		const { current, size } = this.state;
		const { alarm: { detailData: { deviceSno } } } = this.props;
		return {
			query: {
				deviceSno
			},
			current,
			size
		};
	}

	queryData(data) {
		return queryAlarmDetailList(data);
	}

}

export default AlarmTable;

