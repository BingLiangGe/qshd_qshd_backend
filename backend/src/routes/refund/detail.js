import React, { Component } from 'react';
import { Card, Button } from 'antd';
import { browserHistory } from 'dva/router';
import { connect } from 'dva';
import { columns } from './components/table';
import showSecondBread from '../../components/decorator/showSecondBread';
import _ from 'lodash';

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
};

const detailColumns = [
  {
    title: '用户昵称',
    dataIndex: 'userName',
    sort: 2,
  },
  {
    title: '支付时间',
    dataIndex: 'payTime',
    sort: 5,
  },
  {
    title: '退款原因',
    dataIndex: 'refundReason',
    sort: 8,
  },
  // {
  //   title: '审核时间',
  //   dataIndex: 'auditTime',
  //   sort: 9,
  // },
  // {
  //   title: '审核人',
  //   dataIndex: 'auditor',
  //   sort: 10,
  // },
  // {
  //   title: '退款时间',
  //   dataIndex: 'refundTime',
  //   srot: 11,
  // },
  // {
  //   title: '退款人',
  //   dataIndex: 'refunder',
  //   sort: 12,
  // }
];

const notShow = ['index', 'opt', 'auditTime1'];

@connect(({ refund }) => ({ refund }))
@showSecondBread('退款详情')
export default class Detail extends Component {

  componentDidMount() {
    this.qeuryDetail();
  }

  qeuryDetail = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/detail',
      payload: this.props.params.id,
    });
  }

  goBack = () => {
    browserHistory.goBack();
  }

  down = (a, b) => {
    return (a.sort > b.sort) ? 1 : -1;
  }

  render() {
    const { refund: { detailItem } } = this.props;
    return (
      <div className="content-inner">
        <Card
          title="订单退款详情"
          extra={<Button onClick={this.goBack}>返回</Button>}
        >
          <div style={sty.wrapper}>
            {_.orderBy([...columns, ...detailColumns]
              .filter(c => !notShow.includes(c.key)), 'sort', 'asc')
              .map(c => (
                <div style={sty.col}>
                  <p style={sty.title}>{c.title}:</p>
                  <p style={sty.text}>{detailItem[c.dataIndex]}</p>
                </div>
              ))}
          </div>
        </Card>
      </div>
    );
  }
}

