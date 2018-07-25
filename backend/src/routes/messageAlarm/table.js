/*
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import _ from 'lodash';
import getPagination from '../../components/pagination';
import { defaultData } from '../../services/messageAlarm';
import moment from 'moment';

const columns = [
	{
		title: '序号',
        dataIndex: 'index',
        key: 'index',
	},
	{
		title: '标题',
		dataIndex: 'title',
		key: 'title',
	},
	{
		title: '消息描述',
		dataIndex: 'content',
		key: 'content',
	},
	{
		title: '操作',
		key: 'opt'
	}
];

class CardTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      queryData: { ...defaultData.query },
    };
    this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
  }

  componentWillMount() {
    this.query();
  }

  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.query, this.props.query)) {
      const { queryData } = this.state;
      this.setState({ queryData: { ...queryData, current: 1 } });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (!_.isEqual(prevProps.query, this.props.query) || !_.isEqual(prevState.queryData, this.state.queryData)) {
      this.query();
    }
  }

  query() {
    // 请求数据
    const { dispatch, query } = this.props;
    const { queryData } = this.state;
    if (query.reflesh) delete query.reflesh;
    dispatch({
      type: 'messageAlarm/query',
      payload: {
        ...queryData,
        query
      }
    });
  }

  detail = (v) => {
    const { dispatch } = this.props;
    dispatch({ type: 'messageAlarm/pDetail', id: v.productId, onSuccess: () => {
      dispatch({ type: 'messageAlarm/detail', id: v.id });
    } });
  }

  pageChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current, size } });
  }

  pagesizgeChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current: 1, size } });
  }

  renderOpt = (text, record) => {
    return <a onClick={() => this.detail(text)}>详情</a>;
  }

  render() {
    const { loading, messageAlarm, select, ...props } = this.props;
    const { pagination: { current, total }, list, selectedRowKeys } = messageAlarm;
    const rowSelection = select ? {
      onChange: select,
      selectedRowKeys
    } : null;
    return (
      <div>
        <Table
          dataSource={list}
          columns={this.columns}
          pagination={getPagination({
            total,
            current,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
          })}
          rowSelection={rowSelection}
          loading={loading.effects['messageAlarm/query']}
          {...props}
          rowKey="id"
        />
      </div>
    );
  }
}

CardTable.propTypes = {

};

export default connect(
  ({ messageAlarm, loading }) => ({ messageAlarm, loading })
)(CardTable);

