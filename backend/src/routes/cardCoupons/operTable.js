/*
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import _ from 'lodash';
import getPagination from '../../components/pagination';
import { defaultData } from '../../services/cardCoupons';
import moment from 'moment';

export const columns = [
	{
		title: '运营商名称',
		dataIndex: 'name',
		key: 'name',
	},
	{
		title: '所属省市',
    render: v => `${v.province}/${v.city}/${v.area}`,
		key: 'region',
	},
];

class OperTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      queryData: { ...defaultData.query },
    };
    this.columns = columns;
  }

  componentWillMount() {
    this.query();
  }

  componentDidUpdate(prevProps, prevState) {
    if (!_.isEqual(prevState.queryData, this.state.queryData)) {
      this.query();
    }
  }

  query() {
    // 请求数据
    const { dispatch } = this.props;
    const { queryData } = this.state;
    dispatch({
      type: 'cardCoupons/queryOlist',
      payload: {
        ...queryData,
      }
    });
  }

  pageChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current, size } });
  }

  pagesizgeChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current: 1, size } });
  }

  render() {
    const { loading, cardCoupons, select, selectedRowKeys, ...props } = this.props;
    const { operPagination: { current, total }, oList } = cardCoupons;
    const rowSelection = select ? {
        onChange: select,
        selectedRowKeys
      } : null;
    return (
      <div>
        <Table
          dataSource={oList}
          columns={this.columns}
          pagination={getPagination({
            total,
            current,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
          })}
          loading={loading.effects['cardCoupons/queryOlist']}
          rowSelection={rowSelection}
          {...props}
          rowKey="id"
        />
      </div>
    );
  }
}

OperTable.propTypes = {

};

export default connect(
  ({ cardCoupons, loading }) => ({ cardCoupons, loading })
)(OperTable);

