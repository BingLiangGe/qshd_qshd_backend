/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button, Modal, Input, message } from 'antd';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/miniAppAannouncement';
import { getColumns } from '../../components/export';
import { columns } from './table';
import { connect } from 'dva';

const FormItem = Form.Item;

const styles = {
	addBtnContainer: {
		display: "inline-block",
		marginLeft: "10px",
		fontSize: "18px",
	},
	changeBtn: {
		padding: "0 10px",
		height: "auto",
		marginLeft: "10px"
	},
	out: {
		marginBottom: '25px',
		paddingTop: '10px',
		border: '1px solid #eee',
		borderRadius: '6px',
	},
	head: {
		width: '100%',
		borderBottom: '1px solid #eee',
		paddingBottom: '10px',
		marginBottom: '25px',
	},
	tie: {
		display: 'inline-block',
		fontSize: '17px',
		paddingLeft: '20px'
	},
	rig: {
		float: 'right',
		marginRight: '20px'
	},
	span: {
		minHeight: '1em',
		display: 'inline-block'
	}
};

const itemCol = {
	labelCol: { span: 24 },
	wrapperCol: { span: 16 }
};

@connect(({ app, miniAppAannouncement }) => ({ user: app.user, display: miniAppAannouncement.detailDisplay }))
class BaseForm extends Component {
	constructor(props) {
		super(props);
		this.state = {
			visibleModal: 0,
			modalVal: '',
			newColumns: ""
		}
	}

	componentDidMount() {
		let newColumns = []
		let noticeDetail = []
		for (let i in columns) {
			if (columns[i].key !== "noticeDetail" && columns[i].key !== "opt") {
				newColumns.push(columns[i])
			} else if(columns[i].key === "noticeDetail"){
				let newC =	Object.assign({}, columns[i])
				newC.render = text => text || "---"
				noticeDetail.push(newC)
			}
		}
		this.setState({
			newColumns: [...newColumns, ...noticeDetail]
		})
	}


	renderItem = (c) => {
		const { detailData, loading } = this.props;
		return (
				<Col span={c.key === "noticeDetail" ? 23 : 7} offset={1} key={c.key}>
					<FormItem label={
						<div>
							<span>{c.key === "opt" ? null : c.title}</span>
						</div>
					} {...itemCol}>
						<span style={styles.span}>
							{c.render ? c.render(detailData[c.dataIndex], detailData) : c.dataIndex}
						</span>
					</FormItem>
				</Col>
		);
	}

	render() {
		const { display } = this.props;
		const { newColumns } = this.state
		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>公告详情</h3>
					<div style={styles.rig}>
						<Link to="/miniAppAannouncement"><Button>返回列表</Button></Link>
					</div>
				</div>
				<Row>
					{newColumns ? newColumns.map(this.renderItem) : null}
				</Row>
			</div>
		);
	}
}

BaseForm.propTypes = {

};

export default BaseForm;
