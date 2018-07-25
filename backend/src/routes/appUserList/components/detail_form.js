import React, { Component } from 'react';
import { Card, Button } from 'antd';
import { hashHistory } from 'dva/router';

import { columns } from './table';

const sty = {
  row: {
    display: 'flex',
    alignItem: 'center',
    flexWrap: 'wrap',
  },
  col: {
    fontSize: '14',
    lineHeight: '26px',
    width: '33%',
    minHeight: '60',
    padding: 30,
  },
  colTitle: {
    fontSize: 16,
    color: '#333',
  }
};

export default class DetailForm extends Component {
  render() {
    const extra = (<Button onClick={() => hashHistory.goBack()}>返回</Button>);
    return (
      <Card title="APP用户详情" extra={extra} >
        <div style={sty.row}>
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
          </div>
          <div style={sty.col}>
            <p style={sty.colTitle}>APP账号:</p>
            <p>123123123</p>
          </div>
        </div>
      </Card>
    );
  }
}
