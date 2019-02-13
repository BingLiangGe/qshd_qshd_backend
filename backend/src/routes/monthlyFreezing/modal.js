import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, DatePicker, Select, InputNumber, Button } from 'antd';
const { RangePicker } = DatePicker
import moment from 'moment';
import 'moment/locale/zh-cn';
moment.locale('zh-cn');

const FormItem = Form.Item;

const styles = {
	input: {
		marginBottom: '10px',
	}
};

const dateFormat = 'YYYY-MM-DD HH:mm:ss';

let citys = [
	{ name: "全地区", value: "全地区" },
]

const formItemLayout = {
	labelCol: {
		span: 6,
	},
	wrapperCol: {
		span: 14,
	},
	style: styles.input
};

class MyModal extends React.Component {

	state = {
		day: '1',
		count: '1',
		city: '全地区',
		functionOpenTime: '',
		functionEndTime: '',
		dayError: '',
		countError: '',
		cityError: '',
		timeError: '',
		title: "新增",
		id: '',
	}

	componentDidMount() {
		console.log(111)
		this.props.dispatch({
			type: "monthlyFreezing/getCity",
			payload: {}
		})
	}

	componentWillReceiveProps(nextProps) {
		const EditStatus = nextProps.monthlyFreezing.EditStatus
		if (EditStatus && nextProps.data) {
			nextProps.monthlyFreezing.list.forEach((item, index) => {
				if (item.id === EditStatus) {
					this.setState({
						day: item.blockedPackageTime,
						count: item.blockedCount,
						city: item.city,
						functionOpenTime: item.functionOpenTime,
						functionEndTime: item.functionEndTime,
						title: "编辑",
						id: item.id
					})
				}
			})
		}

	}

	onOk = () => {
		const { onOk, monthlyFreezing, dispatch } = this.props;
		const {
			day,
			count,
			city,
			functionOpenTime,
			functionEndTime,
			dayError,
			countError,
			cityError,
			timeError,
			id
		} = this.state;
		const d = {
			blockedPackageTime: day, blockedCount: count, city,
			functionOpenTime: moment(functionOpenTime).format(dateFormat),
			functionEndTime: moment(functionEndTime).format(dateFormat),
		};
		if (!functionOpenTime || !functionEndTime) {
			this.setState({
				timeError: '请选择时间'
			});
			return;
		}
		if (!day) {
			this.setState({
				dayError: '请输入冻结天数'
			});
			return;
		}
		if(!this.getDValue()) {
			return
		}
		if (!count) {
			this.setState({
				countError: '请输入冻结次数'
			});
			return;
		}
		if (!city) {
			this.setState({
				cityError: '请选择开通城市'
			});
			return;
		}
		if (!day ||
			!count ||
			!city ||
			!functionOpenTime ||
			!functionEndTime ||
			dayError ||
			countError ||
			cityError ||
			timeError) return;
		// this.clearState()
		if (monthlyFreezing && monthlyFreezing.EditStatus) {
			d.id = id
			dispatch({
				type: "monthlyFreezing/editItem",
				payload: {
					msg: { ...d },
					callBack: this.clearState
				}
			})
		} else {
			onOk({ t: d, c: this.clearState })
		}

	}

	clearState = () => {
		this.setState({
			day: '1',
			count: '1',
			city: '全地区',
			functionOpenTime: '',
			functionEndTime: '',
			dayError: '',
			countError: '',
			cityError: '',
			timeError: '',
			title: "新增",
			id: '',
		});
		this.props.dispatch({
			type: "monthlyFreezing/set",
			payload: {
				EditStatus: null
			}
		})

	}

	getDValue = () => {
		const { functionOpenTime, functionEndTime, day} = this.state
		const startTime = moment(functionOpenTime).valueOf()
		const endTime = moment(functionEndTime).valueOf()
		if(startTime + (86400000 * day) > endTime) {
			this.setState({
				dayError: '冻结天数必须小于等于结束时间'
			});
			return false
		}
		return true
	}

	change = (val, itemName) => {
		const { list, data } = this.props;
		const state = {
			[itemName]: val,
			[`${itemName}Error`]: "",
		};
		// state.error = list.find(t => t.name === state.name && t.id !== data.id) ? '产品品类已存在' : null;
		// state.error = !state.error && !state.name ? '请输入产品品类' : state.error;
		// state.error = !state.error && !/^[\u4e00-\u9fa5a-zA-Z0-9]{1,30}$/.test(state.name) ? '最多输入30个字符，只能输入中文、数字或英文字母' : state.error;
		this.setState(state);
	}

	getTime = val => {
		const startTime = val[0] ? val[0].format('YYYY-MM-DD HH:mm:ss') : ''
		const endTime = val[1] ? val[1].format('YYYY-MM-DD HH:mm:ss') : ''
		if (startTime >= endTime) {
			this.setState({
				timeError: '结束时间必须大于开始时间'
			});
			return
		}
		this.setState({
			functionOpenTime: startTime,
			functionEndTime: endTime,
			dayError: ""
		})
		
	}

	dateChange = val => {
		this.setState({
			timeError: "",
			functionOpenTime: val[0] ? val[0].format('YYYY-MM-DD HH:mm:ss') : '',
			functionEndTime: val[1] ? val[1].format('YYYY-MM-DD HH:mm:ss') : '',
		})
	}

	render() {
		const { name, day, count, city, functionOpenTime, functionEndTime, title, timeError, dayError, countError, cityError } = this.state;
		const { data, handleCancel, cityMsg, modalVisible, loading, monthlyFreezing } = this.props;
		const visible = data;
		if (cityMsg && cityMsg.length) {
			citys = [...citys, ...cityMsg];
		}
		return (
			<Modal
				title={title + '冻结月卡'}
				visible={modalVisible != null ? modalVisible : visible}
				onOk={this.onOk}
				onCancel={() => { this.clearState(); handleCancel(); }}
				footer={[
					<Button key="back" onClick={() => { this.clearState(); handleCancel(); }}>取消</Button>,
					<Button key="submit" type="primary" loading={loading.effects[`monthlyFreezing/${title == "编辑" ? "add" : "editItem"}`]} onClick={this.onOk}>
						提交
					</Button>
				]}
			>
				<Form layout="horizontal">
					<FormItem label="冻结时间" hasFeedback {...formItemLayout} required help={timeError} validateStatus={timeError ? 'error' : null}>
						<RangePicker
							// defaultValue={[moment(moment(functionOpenTime || Date.now()).format(dateFormat), dateFormat),
							// moment(moment(functionEndTime || Date.now()).format(dateFormat), dateFormat)]}
							showTime
							format="YYYY/MM/DD HH:mm:ss"
							value={[functionOpenTime ? moment(moment(functionOpenTime).format(dateFormat), dateFormat) : "", functionOpenTime ? moment(moment(functionEndTime).format(dateFormat), dateFormat) : ""]}
							// placeholder={title == "编辑" ?
							// 	[moment(functionOpenTime || Date.now()).format(dateFormat),
							// 	moment(functionEndTime || Date.now()).format(dateFormat)] :
							// 	["开始时间", "结束时间"]
							// }
							onChange={this.dateChange}
							onOk={this.getTime}
						/>
					</FormItem>
					<FormItem label="冻结天数" hasFeedback {...formItemLayout} required help={dayError} validateStatus={dayError ? 'error' : null}>
						<InputNumber min={1} value={day} onChange={val => this.change(val, "day")} />
					</FormItem>
					<FormItem label="冻结次数" hasFeedback {...formItemLayout} required help={countError} validateStatus={countError ? 'error' : null}>
						<InputNumber min={1} value={count} onChange={val => this.change(val, "count")} />
					</FormItem>
					<FormItem label="冻结地区" hasFeedback {...formItemLayout} required help={cityError} validateStatus={cityError ? 'error' : null}>
						<Select style={styles.select} value={city} onChange={v => this.setState({ city: v, cityError: "" })}>
							{citys.map(o => <Option value={o.value}>{o.name}</Option>)}
						</Select>
					</FormItem>
				</Form>
			</Modal >
		);
	}
}

MyModal.propTypes = {
	data: PropTypes.object,
	onOk: PropTypes.func,
	handleCancel: PropTypes.func,
};

export default MyModal;
