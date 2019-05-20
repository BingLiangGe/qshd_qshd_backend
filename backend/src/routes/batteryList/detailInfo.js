/**
 * 设备基本信息
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Input, Card, Row, Col, Form } from 'antd';
import { getDeviceStatus } from '../../utils/util';
import moment from 'moment';

const styles = {
    detail: {
        width: '100%',
        minHeight: '380px',
        overflow: 'hidden'
    },
    rowContainer: {
		padding: '0 20px'
	},
    rowStyle: {
		// paddingTop: '15px'
	},
	col: {
		marginTop: '1em'
	},
	p: {
		lineHeight: '28px'
	},
	label: {
		marginBottom: '5px',
		marginTop: '1.5em'
	},
	err: {
		color: '#f04134',
		position: 'absolute',
		width: '100%',
		zIndex: 1,
		left: 0,
		top: '100%',
		paddingLeft: '8px'
	}
};

class DetailInfo extends Component {

	onInputChange = e => {
		const { target: { name, value } } = e;
		this.valueChange(name, value);
	}

	valueChange(key, value) {
		this.props.dispatch({
            type: 'batteryList/setData',
            payload: {
                [key]: value
            }
        });
	}

	renderItem(label, key, render) {
		const { batteryList: { detailData } } = this.props;
		return (
			<Col span={12} style={styles.col}>
				<p style={styles.label}>{label}：</p>
				<p style={styles.p}>{
					detailData ? render ? render(detailData[key], detailData) : detailData[key] || '---' : '---'
				}</p>
			</Col>
		);
	}

	renderInput(label, value, key) {
		return (
			<Col span={12} style={styles.col}>
				<p style={styles.label}>{label}：</p>
				{key ?
					<Input
						name={key}
						value={value}
						onChange={this.onInputChange}
					/> : value
				}
			</Col>
		);
	}

    render() {
		const { batteryList: { tempDetail } } = this.props;
		const { mac, barCode } = tempDetail;

        return (
            <Card title="基本信息" style={styles.detail}>
                <div style={styles.rowContainer}>
                    <Form layout="vertical">
                        <Row gutter={16} style={styles.rowStyle}>
							{this.renderInput('电池条码', barCode, 'barCode')}
							{this.renderInput('电池mac', mac, 'mac')}

							{this.renderItem('电池剩余容量', 'power')}
							{this.renderItem('电池状态', 'workStatus', getDeviceStatus)}

							{this.renderItem('当前位置', 'address')}
							{this.renderItem('信息更新时间', 'utime', time => time ? moment(time).format('YYYY-MM-DD HH:mm:ss') : '---')}

                            {this.renderItem('位置更新时间', 'locationUtime', time => time ? moment(time).format('YYYY-MM-DD HH:mm:ss') : '---')}
                            {this.renderItem('城市', 'city')}

							{this.renderItem('入库时间', 'entryTime', time => time ? moment(time).format('YYYY-MM-DD HH:mm:ss') : '---')}
                            {this.renderItem('激活时间', 'activatedTime', time => time ? moment(time).format('YYYY-MM-DD HH:mm:ss') : '---')}
                            
							{this.renderItem('丢失时间', 'loseTime', time => time ? moment(time).format('YYYY-MM-DD HH:mm:ss') : '---')}
                        </Row>
                    </Form>
                </div>
            </Card>
        );
    }
}

const Detail = Form.create()(DetailInfo);

DetailInfo.propTypes = {
};

export default connect(({ batteryList }) => ({ batteryList }))(Detail);

