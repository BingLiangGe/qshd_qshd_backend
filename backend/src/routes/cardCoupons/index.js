import React, { Component } from 'react';
import { connect } from 'dva';
import { message } from 'antd';
import Table from './table';
import Filter from './filter';
import { defaultData, sync, syncStatus } from '../../services/cardCoupons';
import { isSuccess } from '../../configs/error';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
require('./index.less');


@shouldComponentUpdate
class CardCoupons extends Component {
  state = {
    queryData: {

    }
  };

  queryChange = queryData => {
    this.setState({ queryData });
  }

  sync = async () => {
    if (this.isSync) {
      message.warning('正在同步卡券');
      return;
    }
    this.isSync = true;
    const res = await sync();
    if (isSuccess(res)) {
      this.queryStatus(res.data.syncId);
    }
  }

  queryStatus = async (syncId) => {
    const { dispatch } = this.props;
    const status = await syncStatus({ syncId });
    if (isSuccess(status)) {
      if (status.data.finished) {
        message.success('同步卡劵成功');
        this.isSync = false;
        dispatch({
          type: 'cardCoupons/query',
          payload: {
            size: 10,
            current: 1,
            query: {},
          },
        });
        return;
      }
      await new Promise(res => { setTimeout(res, 1000); });
      this.queryStatus(syncId);
    } else this.isSync = false;
  }

  render() {
    const { dispatch } = this.props;
    const { queryData } = this.state;

    return (
      <div className="content-inner card-coupons">
        <Filter
          query={this.queryChange}
          dispatch={dispatch}
          sync={this.sync}
        />
        <Table
          query={queryData}
        />
      </div>
    );
  }
}

export default connect(({ cardCoupons }) => ({ cardCoupons }))(CardCoupons);
