/*
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link, routerRedux } from 'dva/router';
import _ from 'lodash';
import getPagination from '../../../components/pagination';
import { defaultData } from '../../../services/workOrder';
// import { isSuccess } from '../../../configs/error';
import { onSetItemDecorator } from '../../../components/export';

export const columns = [{
  title: '工单号',
  dataIndex: 'id',
}, {
  title: '描述',
  dataIndex: 'description',
}, {
  title: '设备MAC',
  dataIndex: 'mac',
}, {
  title: '用户',
  dataIndex: 'userName',
}, {
  title: '工单类型',
  dataIndex: 'typeStr',
}, {
  title: '处理人',
  dataIndex: 'handlerName',
}, {
  title: '维护人员',
  dataIndex: 'maintainerName',
}, {
  title: '渠道来源',
  dataIndex: 'sourceStr',
}, {
  title: '修改时间',
  dataIndex: 'ctime',
}, {
  title: '操作',
  key: 'opt',
}];

@onSetItemDecorator
class WorkOrderTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
  }

  componentWillMount() {
    const { location: { query } } = this.props;
    this.query(query.status ? query : { status: 1 });
  }

  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.location.query, this.props.location.query)) {
      this.query(nextProps.location.query);
    }
  }

  query(query) {
    // 请求数据
    const { dispatch } = this.props;
    const { current, size } = query;
    const data = { current, size };
    delete query.current;
    delete query.size;
    data.query = query;
    dispatch({
      type: 'workOrder/query',
      payload: {
        ...defaultData.query,
        ...data
      }
    });
  }

  pageChange = (current, size) => {
    this.queryData(current, size);
  }

  pagesizgeChange = (current, size) => {
    this.queryData(1, size);
  }

  queryData = (current, size) => {
    const { location: { pathname, query }, dispatch } = this.props;
    dispatch(routerRedux.push({
      pathname, query: { ...query, current, size }
    }));
  }

  renderOpt = (text, record) => {
    return <Link to={`workOrder/${record.id}`}>详情</Link>;
  }

  render() {
    const { select, loading, selectedRowKeys, workOrder, notShow = [], ...props } = this.props;
    const { pagination: { current, total } } = workOrder;
    const rowSelection = select ? {
      onChange: (keys) => select(keys),
      selectedRowKeys
    } : null;
    return (
      <div>
        <Table
          dataSource={workOrder.list}
          columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
          pagination={getPagination({
            total,
            current,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
          })}
          rowSelection={rowSelection}
          loading={loading.effects['workOrder/query']}
          {...props}
          rowKey="id"
        />
      </div>
    );
  }
}

WorkOrderTable.propTypes = {

};

export default connect(
  ({ workOrder, loading }) => ({ workOrder, loading })
)(WorkOrderTable);

