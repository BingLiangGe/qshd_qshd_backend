import React, { Component } from 'react';
import { connect } from 'dva';
import { Modal, message } from 'antd';
import { DetailBaseForm, SimpleTable } from '@c/details';
import { columns } from './components/table';
import getPagination from '@c/pagination';
import { agent, operator, unlink } from '@s/installedRule';
import { isSuccess } from '../../configs/error';

const { confirm } = Modal;

const agentColumns = [
  {
    title: '代理商名称',
    dataIndex: 'name',
  },
  {
    title: '所属行政区',
    dataIndex: 'area',
    render: (text, record) => (<span>{`${record.province}/${record.city}/${record.area}`}</span>),
  },
  {
    title: '设备数量',
    dataIndex: 'deviceCount',
  },
  {
    title: '操作',
    dataIndex: 'opt',
  }
];

const operatorColumns = [
  {
    title: '运营商名称',
    dataIndex: 'name',
  },
  {
    title: '所属行政区',
    dataIndex: 'area',
    render: (text, record) => (<span>{`${record.province}/${record.city}/${record.area}`}</span>),
  },
  {
    title: '设备数量',
    dataIndex: 'deviceCount',
  },
  {
    title: '操作',
    dataIndex: 'opt',
  }
];

@connect(({ installedRule }) => ({ installedRule }))
export default class Detail extends Component {

  state = {
    agents: [],
    operators: [],
  }

  componentWillMount() {
    this.queryDetail();
    this.queryList();
  }

  queryDetail = () => {
    const { dispatch, params: { id } } = this.props;
    dispatch({
      type: 'installedRule/detail',
      payload: id,
    });
  }

  queryList = async () => {
    const { params: { id } } = this.props;
    const params = {
      current: 1,
      size: 100,
      query: id,
    };
    const [agents, operators] = await Promise.all([agent(params), operator(params)]);
    if (isSuccess(agents, operators)) {
      this.setState({
        agents: agents.data.records,
        operators: operators.data.records,
      });
    }
  }

  /**
   * linkType: 1: 运营商 2: 代理商
   */
  renderOpt = (text, record, linkType) => <a onClick={() => this.unLink(record, linkType)}>解除关联</a>

  unLink = (record, type) => {
    confirm({
      title: '解除绑定',
      content: '确定要解绑该装机规则吗?',
      onOk: () => this.realUnlink(record, type),
    });
  }

  realUnlink = async (record, type) => {
    const params = {
      ruleId: this.props.params.id,
      [type]: [record.id],
    };
    const res = await unlink(params);
    if (isSuccess(res)) {
      message.success('解绑成功');
      this.queryList();
    }
  }

  operatorColumns = operatorColumns.map(o => o.dataIndex === 'opt' ? { ...o, render: (text, record) => this.renderOpt(text, record, 'operatorIds') } : o)

  agentColumns = agentColumns.map(a => a.dataIndex === 'opt' ? { ...a, render: (text, record) => this.renderOpt(text, record, 'agentIds') } : a)

  render() {
    const { agents, operators } = this.state;
    return (
      <div className="content-inner">
        <DetailBaseForm
          title="规则详情"
          namespace="installedRule"
          columns={columns.filter(c => c.dataIndex !== 'operatorCount' && c.dataIndex !== 'agentCount')}
        />
        <h3 style={{ padding: '10px 0' }}>关联运营商</h3>
        <SimpleTable
          columns={this.operatorColumns}
          dataSource={operators}
          pagination={getPagination()}
        />
        <h3 style={{ padding: '10px 0' }}>关联代理商</h3>
        <SimpleTable
          columns={this.agentColumns}
          dataSource={agents}
          pagination={getPagination()}
        />
      </div>
    );
  }
}
