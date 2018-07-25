/**
 * 设备详情
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, Card, Spin } from 'antd';
import DetailInfo from './detailInfo';
import DeviceMap from './mapInfo';
import DetailTabs from './detailTabs';
require('./detailGrid.less');


const styles = {
	back: {
		marginLeft: '1em'
	},
	bv: {
		textAlign: 'right',
		float: 'right'
	},
	outer: {
		width: '100%',
		minHeight: '470px',
		boxSizing: 'border-box',
		padding: '20px',
	},
	container: {
		width: '100%',
		minHeight: '380px',
		padding: '1px',
		overflow: 'hidden'
	},
	gridStyle: {
		width: '50%',
		textAlign: 'left',
		padding: '1px'
	}
};

class Detail extends Component {

	componentWillMount() {
		this.props.dispatch({
			type: 'batteryList/detail',
			payload: this.props.params.id
		});
	}

	save = () => {
		const { batteryList: { tempDetail, detailData } } = this.props;

		this.props.dispatch({
			type: 'batteryList/update',
			payload: {
				sno: detailData.sno,
				...tempDetail
			}
		});
	}

	render() {
		const rightButton = (
			<div style={styles.bv}>
				<Button type="primary" onClick={this.save}>保存</Button>
				<Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
			</div>
		);
		const { loading } = this.props;
		return (
			<Spin spinning={loading.effects['batteryList/detail']}>
				<div className="content-inner">
					<div style={styles.outer}>
						<Card title={'电池详情'} noHovering={false} bodyStyle={styles.container} extra={rightButton}>
							<Card.Grid noHovering={false} style={styles.gridStyle}><DetailInfo /></Card.Grid>
							<Card.Grid noHovering={false} style={styles.gridStyle}><DeviceMap /></Card.Grid>
						</Card>
					</div>
					{/* <DetailTabs /> */}
				</div>
			</Spin>
		);
	}
}

Detail.propTypes = {

};

export default connect(({ batteryList, loading }) => ({ batteryList, loading }))(Detail);
