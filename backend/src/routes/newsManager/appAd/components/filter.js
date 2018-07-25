import React, { Component } from 'react';
import { Button, Popconfirm, message } from 'antd';
import { connect } from 'dva';

const sty = {
  contentWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 15,
  }
};

@connect(
  ({ appAd }) => ({ appAd })
)
export default class Filter extends Component {

  openAddModal = () => {
    this.props.dispatch({
      type: 'appAd/set',
      addVisible: true,
    });
  }

  openDelConfirm = () => {
    const { appAd: { selectedKeys }, dispatch } = this.props;
    if (!selectedKeys.length) {
      message.warn('请先选择要删除的广告图片!');
      return;
    }
    dispatch({
      type: 'appAd/set',
      delVisible: true,
    });
  }

  onCancel = () => {
    this.props.dispatch({
      type: 'appAd/set',
      delVisible: false,
    });
  }

  delApp = () => {
    const { appAd: { selectedKeys }, dispatch } = this.props;
    dispatch({
      type: 'appAd/remove',
      payload: selectedKeys,
    });
  }

  render() {
    const { appAd: { delVisible } } = this.props;
    return (
      <div style={sty.contentWrapper}>
        <Button onClick={this.openAddModal}>添加</Button>
        <Popconfirm
          title="确定要删除选中的图片吗?"
          visible={delVisible}
          onCancel={this.onCancel}
          onConfirm={this.delApp}
        >
          <Button onClick={this.openDelConfirm} style={{ marginLeft: 15 }}>删除</Button>
        </Popconfirm>
      </div>
    );
  }
}
