import React from 'react';
import { Link } from 'dva/router';
import { connect } from 'dva';
import Table from '@/components/basicTable';

export const columns = [
  {
    title: '规则名称',
    dataIndex: 'name',
  },
  {
    title: '适用产品',
    dataIndex: 'productName',
  },
  {
    title: '关联运营商数量',
    dataIndex: 'operatorCount',
  },
  {
    title: '关联代理商数量',
    dataIndex: 'agentCount',
  },
  {
    title: '装机金额',
    dataIndex: 'fee',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    key: 'opt',
  }
];

@connect(state => state)
export default class BasicTable extends Table {


  link = (linkRuleId) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/set',
      linkVisible: true,
      linkRuleId,
      // selectedRowKeys: [id],
    });
  }

  renderOpt = (text, record) => (
    <div>
      <a style={{ marginRight: 15 }} onClick={() => this.link(record.id)}>关联</a>
      <Link to={`/installedRule/${record.id}`}>详情</Link>
    </div>
  )

  columns = columns.map(c => c.dataIndex === 'opt' ? { ...c, render: this.renderOpt } : c)
}

