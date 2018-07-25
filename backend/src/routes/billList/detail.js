/**
 * 分润账单详情
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, Row, Col, Form, Modal, Spin } from 'antd';
import { Link } from 'dva/router';
import OederTable from './orderTable2';
require('./detail.less');
const FormItem = Form.Item;


const styles = {
	back: {
		marginLeft: '1em'
	},
	bv: {
		padding: '0 1em',
		textAlign: 'right',
		float: 'right'
	},
	hed: {
		borderBottom: '1px solid #eee',
		paddingBottom: '20px'
	},
	form: {
		padding: '40px 20px 15px 40px',
		minHeight: '305px'
	},
	lh: {
		height: '50px',
		border: '1px solid #eee',
		borderRadius: '4px',
		padding: '0px 20px'
	},
	lf: {
		float: 'right'
	},
	nm: {
		display: 'inline-block',
		marginRight: '35px'
	}
};

class Detail extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			showpay: false
		};
	}

	componentDidMount() {
		const { id } = this.props.params;
		const { dispatch } = this.props;
		// 请求账单详情
		dispatch({
			type: 'billList/detail',
			payload: id
		});
	}
	componentWillReceiveProps(nextProps) {
		const sheetNo = nextProps.billList.detailData.sheetNo;
		if (sheetNo && sheetNo !== this.props.billList.detailData.sheetNo) {
			const { dispatch } = this.props;
			dispatch({
				type: 'billList/getSelectedIds',
				payload: sheetNo
			});
			dispatch({
				type: 'billList/billOrderListQueryDataChange',
				payload: {
					query: { sheetNo }
				}
			});
		}
	}
	changeStatus = () => {
		const { detailData: { status: billStatus } } = this.props.billList;
		const { dispatch } = this.props;
		if (billStatus === 1) { // 待审核状态的账单请求审核通过
			dispatch({
				type: 'billList/audit',
				payload: {
				}
			});
		} else if (billStatus === 2 || billStatus === 5) { // 审核通过状态的账单请求分润
			dispatch({
				type: 'billList/reaudit',
				payload: {

				}
			});
		}
	}
	surePay = () => {
		const { dispatch } = this.props;
		this.setState({ showpay: false });
		setTimeout(() => {
			this.setState({ payLoading: true });
		}, 300);
		dispatch({
			type: 'billList/surePay',
			payload: {

			}
		});
	}
	render() {
		const { detailData, payLoading, payStatus, payErrorText, orderCount, orderNumber } = this.props.billList;
		const { status: billStatus } = detailData;
		const { dispatch } = this.props;
		return (
			<div className="content-inner">
				<div style={styles.hed}>
					<h3>
						分润账单详情
						<div style={styles.bv}>
							<Link to="/billList">
								<Button style={styles.back}>返回列表</Button>
							</Link>
						</div>
					</h3>
				</div>
				<div style={styles.form}>
					<Form >
						<Row gutter={2}>
							<Col span={8}>
								<FormItem label="账单号:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
									{detailData.sheetNo}
								</FormItem>
							</Col>
							<Col span={8}>
								<FormItem label="分润对象:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
									{detailData.operatorName}
								</FormItem>
							</Col>
							<Col span={8}>
								<FormItem label="账单状态:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
									{detailData.statusDesc}
								</FormItem>
							</Col>
						</Row>
						{billStatus === 1 ? (
							<Row>
								<Col span={8}>
									<FormItem label="账单金额:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
										¥ {detailData.totalMoney}
									</FormItem>
								</Col>
								<Col span={8}>
									<FormItem label="订单数:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
										{orderNumber}
									</FormItem>
								</Col>
								<Col span={8}>
									<FormItem label="生成时间:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
										{detailData.ctime}
									</FormItem>
								</Col>
							</Row>
						) : null}
						{billStatus === 2 || billStatus === 3 || billStatus === 5 || billStatus === 6 ? (
							<div>
								<Row>
									<Col span={8}>
										<FormItem label={billStatus === 2 ? '待支付金额:' : billStatus === 3 ? '已支付金额' : '支付金额'} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
											¥ {detailData.shareMoney}
										</FormItem>
									</Col>
									<Col span={8}>
										<FormItem label="订单数:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
											{orderNumber}
										</FormItem>
									</Col>
									<Col span={8}>
										<FormItem label="支付方式:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
											<Button type="primary" onClick={() => { this.setState({ showpay: true }); }}>{detailData.payTypeDesc}</Button>
										</FormItem>
									</Col>
								</Row>
								<Row>
									<Col span={8}>
										<FormItem label="审核时间:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
											{detailData.auditTime}
										</FormItem>
									</Col>
									<Col span={8}>
										<FormItem label="生成时间:" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
											{detailData.ctime}
										</FormItem>
									</Col>
								</Row>
							</div>

						) : null}
					</Form>
				</div>
				<div style={styles.lh}>
					<h3 style={{ lineHeight: '50px' }}>
						分润订单列表
						<div style={styles.lf}>
							<div style={styles.nm}>选中订单额：¥ {detailData.shareMoney}</div>
							<div style={styles.nm}>选中订单数：{detailData.orderCount}</div>
							<Button type="primary" onClick={this.changeStatus}>
								{billStatus === 1 ? '审核通过' :
									(billStatus === 2 || billStatus === 5) ? '重新审核' :
										billStatus === 3 ? '分润成功' : '分润系统异常'}
							</Button>
						</div>
					</h3>
				</div>
				<div className="billOrder">
					<OederTable no={detailData.sheetNo} />
				</div>
				<Modal
					title="确认支付" visible={this.state.showpay}
					onOk={this.surePay} onCancel={() => { this.setState({ showpay: false }); }}
					okText="确认支付" cancelText="取消" width="450px"
				>
					<Form>
						<Row gutter={2}>
							<Col span={10} offset={2}>
								<FormItem label="待支付金额:">
									¥ {detailData.shareMoney}
								</FormItem>
							</Col>
							<Col span={10} offset={2}>
								<FormItem label="运营商:" >
									{detailData.operatorName}
								</FormItem>
							</Col>
						</Row>
						<Row gutter={2}>
							<Col span={10} offset={2}>
								<FormItem label="收款账号:">
									{detailData.receiverOpenid}
								</FormItem>
							</Col>
							<Col span={10} offset={2}>
								<FormItem label="收款姓名:">
									{detailData.receiverName}
								</FormItem>
							</Col>
						</Row>
					</Form>
				</Modal>
				<Modal
					visible={payLoading}
					wrapClassName="load_modal"
					onOk={this.surePay} onCancel={() => { this.setState({ showpay: false }); }}
					width="400px" height="300px"
				>
					{payStatus === 0 ?
						(<div>
							<div className="load_tie">正在支付，请稍等......</div>
							<div className="load_logo">
								<Spin size="large" />
							</div>
						</div>) :
						payStatus === 1 ?
							(<div>
								<div>
									<h2>支付成功！</h2>
									<div style={{ textAlign: 'center', paddingTop: '15px' }}>
										<div className="u-icon-radioLB on"></div>
									</div>
								</div>
								<div className="load_btn">
									<Button
										type="primary"
										onClick={() => {
											dispatch({
												type: 'billList/querySuccess',
												payload: { payLoading: false }
											});
										}}
									>
										好的
									</Button>
								</div>
							</div>) :
							(<div>
								<div>
									<h2>支付失败！</h2>
									<div className="errmsg">{payErrorText}</div>
									<div className="errlogo">
										<div className="u-icon-delete"><i></i></div>
									</div>
								</div>
								<div className="load_btn">
									<Button
										type="primary"
										onClick={() => {
											dispatch({
												type: 'billList/querySuccess',
												payload: { payLoading: false }
											});
										}}
									>
										好的
									</Button>
								</div>
							</div>)}
				</Modal>
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(({ billList }) => ({ billList }))(Detail);
