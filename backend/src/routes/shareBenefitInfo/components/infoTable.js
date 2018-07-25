import React, { Component } from 'react';
import { Link, browserHistory } from 'dva/router';
import { connect } from 'dva';
import { Table } from 'antd';
import { infoQuery } from '../../../services/shareBenefitInfo';
import { isSuccess } from '../../../configs/error';
import getPagination from '../../../components/pagination';

const columns = [
  { title: '账单号', dataIndex: 'sheetNo' },
  { title: '账单金额', dataIndex: 'totalMoney' },
  { title: '分润金额', dataIndex: 'shareMoney' },
  { title: '生成时间', dataIndex: 'ctime' },
  { title: '账单状态', dataIndex: 'statusDesc' },
  { title: '操作', dataIndex: 'opt', },
];

class InfoTable extends Component {

  constructor() {
    super();
    this.state = {
      data: [],
      pagination: {
        current: 1,
        size: 10,
        total: 0,
      },
      queryData: {
        current: 1,
        size: 10,
        query: {},
      }
    };
    this.columns = columns.map(c => c.dataIndex === 'opt' ? { ...c, render: this.renderOpt } : { ...c });
  }

  componentDidMount() {
    this.query();
  }


  onShowSizeChange = async (current, size) => {
    const { queryData } = this.state;
    await this.setState({
      queryData: { ...queryData, current, size }
    });
    this.query();
  }

  pageChange = async current => {
    const { queryData } = this.state;
    await this.setState({
      queryData: { ...queryData, current }
    });
    this.query();
  }

  query = async () => {
    const res = await infoQuery(this.state.queryData);
    if (isSuccess(res)) {
      this.setState({
        data: res.data.records,
        pagination: {
          current: Number(res.data.current) || 1,
          size: Number(res.data.size) || 10,
          total: res.data.total,
        }
      });
    }
  }

  toDetail = (record) => {
    // console.log('re', record);
    this.props.dispatch({
      type: 'shareBenefitInfo/updateState',
      payload: {
        currentItem: record,
      }
    });
    browserHistory.push(`shareBenefitInfo/${record.sheetNo}`);
  }


  renderOpt = (text, record) => {
    return (
      <a onClick={() => this.toDetail(record)}>详情</a>
    );
  }
  render() {
    const { data, pagination } = this.state;
    return (
      <Table
        dataSource={data}
        columns={this.columns}
        pagination={getPagination({
          current: pagination.current ? pagination.current : 1,
          pageSize: Number(pagination.size) || 10,
          onChange: this.pageChange,
          onShowSizeChange: this.onShowSizeChange,
          total: pagination.total ? pagination.total : 0
        })}
      />
    );
  }
}

export default connect()(InfoTable);
