/**
 * 告警基本信息
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import _ from 'lodash';
import { Button, Card, Row, Col } from 'antd';
import { Link } from 'dva/router';

const styles = {
	detail: {
		width: '100%',
		overflow: 'hidden'
	},
	rowContainer: {
		padding: '20px'
	},
	rowStyle: {
		paddingTop: '15px'
	},
	p: {
		padding: '4px 0 12px 0'
	}
};

const cols = [
	{ title: '设备Mac', dataIndex: 'deviceAlramInfoDto.deviceMac' },
	{ title: '设备序列号', dataIndex: 'detailData.deviceAlramInfoDto.sno' },
	{ title: '所属经销商', dataIndex: 'deviceAlramInfoDto.peopleInchargeName' },
	{ title: '已绑定用户', dataIndex: 'detailData.deviceAlramInfoDto.sno1' },
	{ title: '联系方式', dataIndex: 'detailData.deviceAlramInfoDto.sno2' },
];

class Info extends Component {

	renderCol = (c) => {
		const { data } = this.props;
		return (
			<Col span={8} key={c.key || c.dataIndex}>
				<p>{c.title}：</p>
				<p style={styles.p}>{_.get(data, c.dataIndex) || '无'}</p>
			</Col>
		);
	}

	render() {
		const { title } = this.props;
		const rightButton = (
			<div style={styles.bv}>
				<Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
			</div>
		);

		return (
			<Card title={title} style={styles.detail} extra={rightButton}>
				<div style={styles.rowContainer}>
					<Row gutter={16} style={styles.rowStyle}>
						{cols.map(this.renderCol)}
					</Row>
				</div>
			</Card>
		);
	}
}

export default Info;

