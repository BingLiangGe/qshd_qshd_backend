import React, { Component } from 'react';
import { Card, Button } from 'antd';
import { connect } from 'dva';
import { hashHistory } from 'dva/router';

import { columns } from './table';

const sty = {
  row: {
    display: 'flex',
    alignItem: 'center',
    flexWrap: 'wrap',
  },
  col: {
    // fontSize: '14',
    lineHeight: '26px',
    width: '33%',
    minHeight: '60',
    padding: 30,
  },
  colTitle: {
    fontSize: 14,
    color: '#119dd7',
  }
};

const otherColumns = [
  {
    title: '手机号',
    dataIndex: 'mobile',
  },
  {
    title: '昵称',
    dataIndex: 'nickname',
  },
  {
    title: '创建时间',
    dataIndex: 'ctime',
  },
  {
    title: '修改时间',
    dataIndex: 'utime',
  },
];

const detailColumns = columns.filter(c => c.dataIndex !== 'index').concat(otherColumns);

@connect(
  ({ maintainerList }) => ({ maintainerList })
)
export default class DetailForm extends Component {

  componentDidMount() {
    this.queryDetail();
  }

  queryDetail = () => {
    const { dispatch, id } = this.props;
    dispatch({
      type: 'maintainerList/detail',
      payload: id,
    });
  }

  render() {
    const extra = (<Button onClick={() => hashHistory.goBack()}>返回</Button>);
    const { maintainerList: { currentItem } } = this.props;
    return (
      <Card title="APP用户详情" extra={extra} >
        <div style={sty.row}>
          {detailColumns.map(d => (
            <div style={sty.col}>
              <p style={sty.colTitle}>{d.title}:</p>
              <p>{currentItem[d.dataIndex]}</p>
            </div>
          ))}
          {/* <div style={sty.col}>
            <p style={sty.colTitle}>APP账号:</p>
            <p>123123123</p>
          </div>
          <div style={sty.col}>
            <p style={sty.colTitle}>APP账号:</p>
            <p>123123123</p>
          </div>
          <div style={sty.col}>
            <p style={sty.colTitle}>APP账号:</p>
            <p>123123123</p>
          </div>
          <div style={sty.col}>
            <p style={sty.colTitle}>APP账号:</p>
            <p>123123123</p>
          </div> */}
        </div>
      </Card>
    );
  }
}
