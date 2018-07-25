import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, message } from 'antd';
import { columns } from './table';
import { SearchBtn, SearchKeyword, DeleteBtn } from '@c/filters';

const sty = {
  container: {
    padding: '10px 20px',
    paddingBottom: 5,
  },
  search: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  operation: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 10,
  },
  but: {
    marginRight: '1em'
  },
};

@connect(({ installedRule, app }) => ({ installedRule, user: app.user }))
export default class Filter extends Component {

  link = () => {
    const { dispatch, installedRule: { selectedRowKeys } } = this.props;
    if (!selectedRowKeys.length) {
      message.warn('请先选择装机规则!');
      return;
    }
    dispatch({
      type: 'installedRule/set',
      linkVisible: true,
    });
  }

  add = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/updateState',
      payload: {
        addVisible: true,
      }
    });
  }

  reset = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/reset',
      payload: {
        defaultKey: '',
      }
    });
  }

  render() {
    return (
      <div style={sty.container}>
        <div style={sty.search}>
          <SearchKeyword
            columns={columns.filter(c => c.dataIndex === 'name')}
            namespace="installedRule"
          />
          <SearchBtn
            namespace="installedRule"
            reset={this.reset}
          />
        </div>
        <div style={sty.operation}>
          <Button
            type="primary"
            style={{ marginRight: '1em' }}
            icon="fork"
            className="opt-but"
            onClick={this.link}
          >
            关联
          </Button>
          <Button
            type="primary"
            style={{ marginRight: '1em' }}
            icon="plus"
            className="opt-but"
            onClick={this.add}
          >
            添加
          </Button>
          <DeleteBtn
            namespace="installedRule"
            item="装机规则"
          />
        </div>
      </div>
    );
  }
}
