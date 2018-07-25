/**
 * 编辑首页看板
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Modal, Row, Col, Checkbox } from 'antd';
import _ from 'lodash';


const styles = {
	title: {
		fontSize: '16px',
		color: '#108ee9',
		marginBottom: '0.5em'
	},
	hr: {
		margin: '1em 0'
	},
	row: {
		lineHeight: '2',
		marginBottom: '0.5em'
	}
};

const typeToName = {
	device: '设备分析',
	user: '用户分析',
	order: '订单分析',
};

function show(pro, name) {
	const is = pro === '博力威电池';
	if (name === '当前故障设备数') return false;
	else if (is) return name !== '设备地区分布' && name !== '设备地区分布排行' && name !== '设备订单率趋势' && name !== '昨日设备订单率';
	else return true;
}

class MyModal extends React.Component {
	constructor(props, context) {
		super(props, context);
		const { userPanels = [] } = props;
		this.state = {
			ids: userPanels.map(p => p.id)
		};
		this.data = [];
	}

	componentWillReceiveProps(nextProps) {
		const { userPanels = [] } = nextProps;
		const newState = {};
		if (userPanels !== this.props.userPanels) {
			newState.ids = userPanels.map(p => p.id);
			this.data = [];
		}
		this.setState(newState);
	}

	onOk = () => {
		const { onOk, handleCancel } = this.props;
		this.data.length ? onOk(_.cloneDeep(this.data)) : handleCancel();
	}

	onCheck = e => {
		const { ids } = this.state;
		const id = e.target.id;
		let newIds = null;
		const checked = ids.includes(id);
		const isShow = e.target.checked * 1;
		const target = this.data.find(d => d.id === id);
		!checked && e.target.checked ? newIds = ids.concat(id) : null;
		checked && !e.target.checked ? newIds = ids.filter(i => i !== id) : null;
		this.setState({ ids: newIds });
		target ? target.isShow = isShow : this.data.push({ id, isShow });
	}

	render() {
		const { ids } = this.state;
		const { handleCancel, visible, panels, productName } = this.props;
		return (
			<Modal
				title={'编辑看板'}
				visible={visible}
				onOk={this.onOk}
				onCancel={handleCancel}
			>
				{
					Object.keys(panels).map(title => (
						<div key={title}>
							<h4 style={styles.title}>{title}</h4>
							{
								Object.keys(panels[title]).map(key => {
									const arr = panels[title][key];
									if (key !== '告警分析' && key !== '分润分析') {
										return (
											<Row gutter={16} key={key} style={styles.row}>
												<Col span={4}>{key}:</Col>
												<Col span={20}>
													{arr.map(i => {
														if (show(productName, i.moduleItemName)) {
															return (
																<Checkbox
																	onChange={this.onCheck}
																	checked={ids.includes(i.id)}
																	id={i.id}
																	key={i.id}
																>
																	{i.moduleItemName}
																</Checkbox>
															);
														}
													})}
												</Col>
											</Row>
										);
									}
								})
							}
						</div>
					))
				}
			</Modal>
		);
	}
}

MyModal.propTypes = {
	data: PropTypes.object,
	onOk: PropTypes.func,
	handleCancel: PropTypes.func,
};

export default MyModal;
