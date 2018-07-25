/**
 * 分润规则基本信息
 */
import React, { Component } from 'react';
import { Modal, Table, Radio, message } from 'antd';
import { connect } from 'dva';
import getPagination from '@c/pagination';
import { defaultHandleData } from '@s/workOrder';
import { listByOperator as queryLaunch } from '@s/deviceLaunchArea';
import { isSuccess } from '../../../configs/error';
import { link, agentListForLink, operatorListForLink } from '@s/installedRule';

const RadioGroup = Radio.Group;

const columns = [
  {
    title: '名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '所属省市',
    render: text => `${text.province}/${text.city}/${text.area}`,
    key: 'pro'
  },
  {
    title: '地址',
    dataIndex: 'address',
    key: 'address'
  },
];

const queryFunObj = {
  1: queryLaunch,
  2: operatorListForLink,
  3: agentListForLink
};

@connect(({ installedRule, loading }) => ({ installedRule, loading }))
export default class LinkModal extends Component {
  state = {
    type: 1,
    agentIds: [],
    operatorIds: [],
    total: 0,
  }

  componentWillMount() {
    this.query({ ...defaultHandleData.query, query: { type: 1 } });
  }

  componentWillReceiveProps(nextProps) {
    if (!nextProps.installedRule.linkVisible && this.props.installedRule.linkVisible) {
      this.setState({
        agentIds: [],
        operatorIds: [],
        type: 1,
        dataSource: [],
      });
    }
  }

  // 隐藏modal
  onCancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/set',
      linkVisible: false,
    });
  }
  onChange = async (e) => {
    const type = e.target.value;
    await this.setState({ type });
    this.queryDataSource();
  }

  queryDataSource = async (params = {}) => {
    const { installedRule: { linkRuleId } } = this.props;
    const res = await queryFunObj[this.state.type]({ query: linkRuleId, size: 1000, current: 1, ...params });
    if (isSuccess(res)) {
      this.setState({
        dataSource: res.data.records,
        total: res.data.total,
      });
    }
  }

  pageChange = (current, size) => {
    this.queryDataSource({ current, size });
  }
  pagesizgeChange = (current, size) => {
    this.queryDataSource({ current, size });
  }

  // 请求
  query = (payload) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/queryHandleList',
      payload
    });
  }

  rowChange = (keys) => {
    const { type } = this.state;
    this.setState({
      [type === 2 ? 'operatorIds' : 'agentIds']: keys,
    });
  };

  submit = async () => {
    const { agentIds, operatorIds } = this.state;
    const { installedRule: { linkRuleId }, dispatch } = this.props;
    if (!agentIds.length && !operatorIds.length) {
      message.warn('请至少选择一个运营商或代理商!');
      return;
    }
    const res = await link({ agentIds, operatorIds, ruleId: linkRuleId });
    if (isSuccess(res)) {
      message.success('关联成功!');
      dispatch({
        type: 'installedRule/updateState',
        payload: {
          selectedRowKeys: [],
        }
      });
      dispatch({
        type: 'installedRule/query',
      });
      this.onCancel();
    }
  }

  render() {
    const { installedRule } = this.props;
    const { linkVisible, targets } = installedRule;
    const { type, total, dataSource, agentIds, operatorIds } = this.state;
    const agentRowSelection = {
      onChange: this.rowChange,
      selectedRowKeys: agentIds,
    };
    const operatorRowSelection = {
      onChange: this.rowChange,
      selectedRowKeys: operatorIds,
    };

    const rowSelection = {
      2: operatorRowSelection,
      3: agentRowSelection,
    };

    return (
      <Modal
        visible={linkVisible}
        onCancel={this.onCancel}
        onOk={this.submit}
        title="选择关联运营商/代理商"
        width={600}
      >
        <div>
          <div style={{ paddingLeft: '20px', marginBottom: '20px' }}>
            <RadioGroup onChange={this.onChange} value={type}>
              {targets.map(t => (
                <Radio value={t.code}>{t.desc}</Radio>
              ))}
            </RadioGroup>
          </div>
          <Table
            dataSource={dataSource}
            columns={columns}
            pagination={getPagination({
              total,
              onChange: this.pageChange,
              onShowSizeChange: this.pagesizgeChange
            })}
            rowSelection={rowSelection[type]}
            rowKey="id"
          />
        </div>
      </Modal>
    );
  }
}

