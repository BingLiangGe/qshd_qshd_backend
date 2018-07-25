import React, { Component } from 'react';
import { Select, Button, Input } from 'antd';

const Option = Select.Option;

const selOptions = [
  { value: 'nickName', label: '用户账号' },
  { value: 'mobile', label: '联系方式' },
];

const sty = {
  flexContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 15px',
  }
};

export default class Filter extends Component {
  render() {
    return (
      <div>
        <div style={sty.flexContent}>
          <Select defaultValue="nickName">
            {selOptions.map(s => (<Option value={s.value}>{s.label}</Option>))}
          </Select>
          <Input style={{ width: '15em' }} />
          <div style={{ flex: 1 }} />
          <Button className="search" type="primary" icon="search">搜索</Button>
          <Button style={{ marginLeft: 15 }} icon="sync">重置</Button>
        </div>
        <div style={{ clear: 'both', overflow: 'hidden', paddingRight: 15 }}>
          <Button style={{ float: 'right', margin: '1em 0' }}>导出</Button>
        </div>
      </div>
    );
  }
}
