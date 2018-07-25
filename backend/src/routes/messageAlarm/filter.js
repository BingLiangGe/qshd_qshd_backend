/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { Button, Modal, message } from 'antd';
import { del, defaultData } from '../../services/messageAlarm';
import { isSuccess } from '../../configs/error';

const styles = {
  main: {
    margin: '1em 0'
  },
  select: {
    width: '12em'
  },
  input: {
    width: '10em',
    margin: '0 1em'
  },
  but: {
    marginRight: '1em'
  },
  s: {
    float: 'right'
  },
  rd: {
    marginTop: '2em',
    height: '2em'
  }
};

class Filter extends Component {
  state = {}

  add = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'messageAlarm/querySuccess',
      payload: { detail: {} }
    });
  }

  showDelModal = () => {
    const { keys } = this.props;
    if (!keys || !keys.length) {
      message.warn('请先选中要删除的消息提醒!');
      return;
    }
    this.setState({
      delVisible: true,
    });
  }

  delete = async () => {
    const { keys, dispatch } = this.props;
    const res = await del(keys);
    if (isSuccess(res)) {
      this.setState({ delVisible: false });
      message[res.data.includes('成功') ? 'success' : 'error'](res.data);
      dispatch({ type: 'messageAlarm/set', selectedRowKeys: [] });
      this.query();
    }
  }

  query() {
    const { dispatch } = this.props;
    dispatch({
      type: 'messageAlarm/query',
      payload: { ...defaultData.query, query: {} }
    });
  }

  render() {
    const { delVisible } = this.state;
    return (
      <div style={styles.main}>
        <div>
          <div style={styles.rd}>
            <div style={styles.s}>
              <Button
                style={styles.but}
                icon="plus"
                className="opt-but"
                onClick={this.add}
              >
                添加
                </Button>
              <Button onClick={this.showDelModal} icon="delete" className="opt-but">删除</Button>
            </div>
            <Modal
              title="删除选中工单"
              visible={delVisible}
              onOk={this.delete}
              onCancel={() => this.setState({ delVisible: false })}
            >
              确定要删除选择中的提醒消息吗？
            </Modal>
          </div>
        </div>
      </div>
    );
  }
}

export default Filter;
