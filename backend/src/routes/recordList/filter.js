/**
 * Created by C:\Users\admin on 2018/12/25.
 */

import React, { Component } from 'react';
import { Row, Col } from 'antd';
import recordList, { defaultData } from '../../services/recordList';
const { getAllMsg } = recordList;
import { isSuccess } from '../../configs/error';

const styles = {
	main: {
		margin: '1em 0',
		marginBottom: '2.7em'
	},
	title: {
		paddingBottom: "1.5em",
	}
};

class IndexFilter extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			key: 'barCode',
			workStatusKey: '',
		};
	}

	render() {
		const { key, workStatusKey, keyWord, modalVisible } = this.state;
		const { titleText, recordList, recordMouth } = this.props;
		const carMsgList = recordList ? recordList.carMsgList : recordMouth ? recordMouth.carMsgList : null
		const carList = [
			{ name: "当前总车辆", counts: carMsgList ? carMsgList.nowCount : "---" },
			{ name: "使用中车辆", counts: carMsgList ? carMsgList.countVehicle : "---" },
			{ name: "当月返点车辆", counts: carMsgList ? carMsgList.nowReturnPoint : "---" },
		]
		return (
			<div>
				<div style={styles.main}>
					<Row type="flex" justify="space-around" align="middle">
						{
							carList.map((item, index) => (<Col>
								<Row type="flex" justify="center" align="middle">
									<Col>
										<h2>{item.name}</h2>
									</Col>
								</Row>
								<Row type="flex" justify="center" align="middle">
									<Col>
										<h1>{item.counts}</h1>
									</Col>
								</Row>
							</Col>))
						}
					</Row>
				</div>
				{
					titleText ? <div>
						<p style={styles.title}>{titleText}</p>
					</div> : null
				}
			</div>
		);
	}
}

export default IndexFilter;
