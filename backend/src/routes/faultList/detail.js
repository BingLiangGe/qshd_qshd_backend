/**
 * 告警详情
 */
import React, { Component } from 'react';
import { detail } from '../../services/alarm';
import { isSuccess } from '../../configs/error';
import AlarmInfo from './detailInfo';
import DetailGrid from './detailGrid';


const styles = {
	outer: {
		width: '100%',
		boxSizing: 'border-box',
		padding: '20px 0',
	}
};


class Detail extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			detailData: null,
		};
	}

	async componentWillMount() {
		const { params: { id } } = this.props;
		const res = await detail(id);
		console.log(res);
		if (isSuccess(res)) {
			this.setState({ detailData: res.data });
		}
	}

	render() {
		const { detailData } = this.state;
		return (
			<div className="content-inner">
				<div style={styles.outer}>
					<AlarmInfo data={detailData} title="故障详情" />
				</div>
				<div>
					<DetailGrid data={detailData} />
				</div>
			</div>
		);
	}
}

export default Detail;
