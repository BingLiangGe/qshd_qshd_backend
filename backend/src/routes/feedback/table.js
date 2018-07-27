/**
 * 反馈表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import _ from 'lodash';
import { defaultData } from '../../services/feedback';
import getPagination from '../../components/pagination';


const styles = {
	icon: {
		fontSize: '16px',
		marginRight: '1em'
	}
};

const columns = [
	{
		title: '序号',
		dataIndex: 'index',
		width: 70,
	},
	{
		title: '用户呢称',
		dataIndex: 'nickName',
		key: 'nickName',
	},
	{
		key: 'cha',
		width: 120
	},
	{
		title: '联系电话',
		dataIndex: 'mobile',
		key: 'mobile'
	},
	{
		title: '内容',
		dataIndex: 'content',
		key: 'content',
	},
	{
		title: '图片数',
		dataIndex: 'pictureNum',
		key: 'pictureNum'
	},
	{
		title: '反馈时间',
		render: (text, record) => {
			return moment(text.ctime).format('YYYY-MM-DD HH:mm:ss');
		},
		key: 'ctime'
	},
	{
		title: '操作',
		key: 'opt'
	}
];

class FeedbackTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: props.query,
			detailData: null,
			feedback: {
				list: [],
				pagination: {
					current: 1,
					total: 0
				}
			}
		};
		this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
	}

	componentDidMount() {
		this.query();
	}
	componentWillReceiveProps(nextProps) {
		const newState = {
			queryData: { ...nextProps.query, ...this.state.queryData }
		};
		if (nextProps.feedback) {
			// 改变列表的显示
			this.columns.forEach(c => {
				if (c.key === 'cha' && nextProps.feedback.isMobile !== 3) {
					c.title = '用户头像';
					c.render = (text, record) => {
						return (
							<span>
								<img style={{ width: '30px' }} src={text.avatar} />
							</span>);
					};
					delete c.dataIndex;
				} else if (c.key === 'cha' && nextProps.feedback.isMobile === 3) {
					c.title = '用户账号';
					delete c.render;
					c.dataIndex = 'recipientName';
				}
			});
			newState.feedback = nextProps.feedback;
		}
		this.setState(newState);
	}
	componentDidUpdate(prevProps, prevState) {
		if (!_.isEqual(prevState.queryData, this.state.queryData)) {
			this.query();
		}
	}

	query() {
		// 请求数据
		const { dispatch, query } = this.props;
		const queryData = { ...query, ...this.state.queryData, };
		// 编辑请求数据的结构
		const data = {};
		data.current = queryData.current;
		data.size = queryData.size;
		delete queryData.current;
		delete queryData.size;
		data.query = queryData;
		dispatch({
			type: 'feedback/query',
			payload: data
		});
	}

	pageChange = current => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current }
		});
	}
	pageSizeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current: 1, size }
		});
	}
	renderOpt = (text, record) => {
		return <Link to={`feedback/${record.id}/${record.isMobile}`}>详情</Link>;
	}

	render() {
		const { feedback } = this.state;
		return (
			<div>
				<Table
					dataSource={feedback.list}
					columns={this.columns}
					pagination={getPagination({
						current: feedback.pagination.current ? feedback.pagination.current : 1,
						onChange: this.pageChange,
						onShowSizeChange: this.pageSizeChange,
						total: feedback.pagination.total ? feedback.pagination.total : 0
					})}
					rowKey="id"
				/>
			</div>
		);
	}
}

FeedbackTable.propTypes = {

};

export default connect(
	({ feedback, loading }) => ({ feedback, loading })
)(FeedbackTable);

