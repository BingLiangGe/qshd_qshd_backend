/**
 * 分润规则基本信息
 */
import React, { Component } from 'react';
import { Modal, Table, Radio } from 'antd';
import { connect } from 'dva';
import getPagination from '../../../components/pagination';
import { defaultHandleData } from '../../../services/workOrder';

const RadioGroup = Radio.Group;

const columns = [
	{
		title: '名称',
		dataIndex: 'name',
		key: 'name',
	},
	{
    title: '所属省市',
    render: text => `${text.province}/${text.area}/${text.city}`,
		key: 'pro'
	},
	{
		title: '地址',
		dataIndex: 'address',
		key: 'address'
	},
];

class HandleList extends Component {
  state = {
    type: 1
  }

  componentWillMount() {
    this.query({ ...defaultHandleData.query, query: { type: 1 } });
  }
  // 隐藏modal
  onCancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'workOrder/hideHandleModal',
    });
  }
  onChange = (e) => {
    const type = e.target.value;
    this.query({ ...defaultHandleData.query, query: { type } });
    this.setState({ type, keys: [] });
  }
  pageChange = (current, size) => {
    const { type } = this.state;
    this.query({ ...defaultHandleData.query, current, size, query: { type } });
  }
  pagesizgeChange = (current, size) => {
    const { type } = this.state;
    this.query({ ...defaultHandleData.query, current: 1, size, query: { type } });
  }

  // 请求
  query = (payload) => {
    const { dispatch } = this.props;
    dispatch({
        type: 'workOrder/queryHandleList',
        payload
    });
  }
  rowChange = (keys, rows) => {
    this.setState({ keys, selectedObj: rows[0] });
  };
  submit = () => {
    const { setHandle } = this.props;
    const { selectedObj = {} } = this.state;
    setHandle(selectedObj);
    this.onCancel();
  }

  render() {
    const { workOrder, loading } = this.props;
    const { modalHandleVisible, handleList, handlePagination: { total, current } } = workOrder;
    const { type, keys = [] } = this.state;
    const rowSelection = {
      type: 'radio', // 限制单选
      onChange: this.rowChange,
      selectedRowKeys: keys
    };
    return (
      <Modal
        visible={modalHandleVisible}
        onCancel={this.onCancel}
        onOk={this.submit}
        title="选择处理人"
        width={600}
      >
        <div>
            <div style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                <RadioGroup onChange={this.onChange} value={type}>
                    <Radio value={1}>运营商</Radio>
                    <Radio value={2}>代理商</Radio>
                </RadioGroup>
            </div>
            <Table
            dataSource={handleList}
            columns={columns}
            pagination={getPagination({
                total,
                current,
                onChange: this.pageChange,
                onShowSizeChange: this.pagesizgeChange
            })}
            rowSelection={rowSelection}
            loading={loading.effects['workOrder/queryHandleList']}
            rowKey="id"
            />
        </div>
      </Modal>
    );
  }
}

export default connect(({ workOrder, loading }) => ({ workOrder, loading }))(HandleList);
