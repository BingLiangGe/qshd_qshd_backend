import React from 'react';
import { connect } from 'dva';
import { Button, Tabs, Spin } from 'antd';
import BaseMsg from './baseMsg';
import DeliveryForm from './deliveryForm';
import { query } from '../../services/cardCoupons';
import { isSuccess } from '../../configs/error';
require('./index.less');

const TabPane = Tabs.TabPane;

const styles = {
  add: {
    marginLeft: '1em'
  },
  right: {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingBottom: '20px'
  }
};

class Detail extends React.Component {
  state = {
    undispatchCardList: [],
  }
  async componentWillMount() {
    const { dispatch, params: { id } } = this.props;
    dispatch({ type: 'cardCoupons/detail', id });
    // 获取未投放的卡劵
    const res = await query({
      current: 1, size: 1000,
      query: {
        dispatched: false,
      }
    });
    if (isSuccess(res)) {
      const undispatchCardList = res.data.records;
      this.setState({ undispatchCardList });
    }
  }

  save = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'cardCoupons/querySuccess',
      payload: {
        submit: Math.random()
      }
    });
  }

  render() {
    const { params: { id }, cardCoupons, loading } = this.props;
    const { key, undispatchCardList } = this.state;
    const { detail, info } = cardCoupons;
    return (
      <div className="card-coupons-detail">
        <Spin spinning={loading.effects['cardCoupons/detail']}>
          <div className="content-inner">
            <h3 style={{ float: 'left' }}>卡劵详情</h3>
            <div style={styles.right}>
              {key === '2' ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.save}>保存</Button> : null}
              <Button onClick={() => window.history.back()}>返回</Button>
            </div>
            <Tabs defaultActiveKey="1" onChange={(key) => this.setState({ key })}>
              <TabPane tab="基本信息" key="1">
                <BaseMsg detail={detail} info={info} />
              </TabPane>
              {
                undispatchCardList.some(v => id === v.cardId) ? null :
                  <TabPane tab="投放管理" key="2">
                    <Spin spinning={loading.effects['cardCoupons/info']}>
                      <div style={{ padding: '10px' }}><DeliveryForm id={id} info={info} /></div>
                    </Spin>
                  </TabPane>
              }
            </Tabs>
          </div>
        </Spin>
      </div>
    );
  }
}

export default connect(
  ({ cardCoupons, loading }) => ({ cardCoupons, loading })
)(Detail);
