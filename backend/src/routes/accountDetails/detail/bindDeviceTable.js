/**
 * 充值表格
 */
import React, { Component } from 'react';
import _ from 'lodash';
import { Table } from 'antd';
import { connect } from 'dva';
import moment from 'moment';
import getPagination from '../../../components/pagination';

const columns = [
  {
    title: 'mac地址',
    dataIndex: 'mac',
    key: 'mac',
  },
  {
    title: '序列号',
    dataIndex: 'sno',
    key: 'sno'
  },
  {
    title: '设备状态',
    dataIndex: 'deciveStatusDesc',
    key: 'deciveStatusDesc',
  },
  {
    title: '在线状态',
    dataIndex: 'onlineStatusDesc',
    key: 'onlineStatusDesc',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    key: 'opt',
  },
];

class BindDeviceTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      queryData: { current: 1, size: 10 }
    };
  }

  componentDidMount() {
    this.query();
  }

  componentWillReceiveProps(nextProps) {
    const { queryData } = this.state;
    if (!_.isEqual(nextProps.query, this.props.query)) {
      this.setState({
        queryData: { ...queryData, current: 1 }
      });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (!_.isEqual(prevState.queryData, this.state.queryData) || !_.isEqual(prevProps.query, this.props.query)) {
      this.query();
    }
  }

  query() {
    // 请求数据
    const { dispatch, query } = this.props;
    const queryData = { ...query, ...this.state.queryData };
    dispatch({
      type: 'recharge/query',
      payload: queryData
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

  render() {
    const { recharge } = this.props;
    return (
      <div>
        <Table
          dataSource={recharge.list}
          columns={columns}
          pagination={getPagination({
            current: recharge.page || 1,
            onChange: this.pageChange,
            onShowSizeChange: this.pageSizeChange,
            total: recharge.total || 0
          })}
          rowKey="id"
        />
      </div>
    );
  }
}

BindDeviceTable.propTypes = {

};

export default connect(
  ({ recharge, loading }) => ({ recharge, loading })
)(BindDeviceTable);

