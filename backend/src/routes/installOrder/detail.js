import React, { Component } from 'react';
import { DetailBaseForm } from '@c/details';
import { columns } from './components/table';
import { connect } from 'dva';

const extraColumns = [
  {
    title: '下单时间',
    dataIndex: 'ctime',
  },
];

@connect(({ installOrder }) => ({ installOrder }))
export default class Detail extends Component {


  componentDidMount() {
    this.queryDetail();
  }

  queryDetail = () => {
    const { dispatch, params: { id } } = this.props;
    dispatch({
      type: 'installOrder/detail',
      payload: id,
    });
  }

  render() {
    return (
      <div className="content-inner">
        <DetailBaseForm
          title="规则详情"
          namespace="installOrder"
          columns={[...columns, ...extraColumns].filter(c => c.dataIndex !== 'operatorCount' && c.dataIndex !== 'agentCount')}
        />
      </div>
    );
  }
}
