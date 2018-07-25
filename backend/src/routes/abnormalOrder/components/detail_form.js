import React, { Component } from 'react';
import { connect } from 'dva';
import { Card, Button } from 'antd';
import { browserHistory } from 'dva/router';
import { columns } from './table';
import moment from 'moment';

const sty = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: 20,
  },
  col: {
    flex: '0 0 25%',
    height: 80,
  },
  title: {
    color: '#108ee9',
  },
  text: {
    marginTop: 5,
  },
  content: {
    marginTop: 10,
  }
};

const otherItem = [
  {
    title: '下单时间',
    dataIndex: 'orderTime',
    render: (text) => moment(text).format('YYYY-MM-DD hh:mm:ss')
  },
  {
    title: '设备使用时长',
    dataIndex: 'orderTime',
    render: (text) => moment(text).format('YYYY-MM-DD hh:mm:ss')
  },
  {
    title: '收费名称',
    dataIndex: 'serviceMode',
  },
  {
    title: '收费详情',
    dataIndex: 'servicetype',
  }
];

const notShow = ['index', 'opt', 'abnormalReasonDesc'];

@connect(({ abnormalOrder }) => ({ abnormalOrder }))
export default class DetailForm extends Component {

  componentDidMount() {
    this.queryDetail();
  }

  componentWillUnmount() {
    this.props.dispatch({
      type: 'abnormalOrder/set',
      payload: {
        detailItem: {},
      }
    });
  }

  queryDetail = () => {
    const { dispatch, id } = this.props;
    dispatch({
      type: 'abnormalOrder/queryDetail',
      payload: id,
    });
  }

  goBack = () => {
    browserHistory.goBack();
  }

  render() {
    const { abnormalOrder: { detailItem } } = this.props;
    return (
      <div className="content-inner">
        <Card
          noHovering
          title="异常订单详情"
          extra={<Button onClick={this.goBack}>返回</Button>}
        >
          <div style={sty.wrapper}>
            {[...columns, ...otherItem]
              .filter(c => !notShow.includes(c.dataIndex))
              .map(c => (
                <div style={sty.col}>
                  <p style={sty.title}>{c.title}:</p>
                  <p style={sty.content}>
                    {
                      c.render
                        ? c.render(detailItem[c.detailIndex] || detailItem[c.dataIndex])
                        : detailItem[c.detailIndex] || detailItem[c.dataIndex]
                    }
                  </p>
                </div>
              ))}
            <div style={{ flex: '0 0 100%', marginBottom: 20 }}>
              <p style={sty.title}>异常原因:</p>
              <p style={sty.content}>{detailItem.abnormalReasonDesc}</p>
            </div>
            <div style={{ flex: '0 0 100%' }}>
              <p style={sty.title}>下发生命周期:</p>
              <p style={sty.content}>{detailItem.aa}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }
}
