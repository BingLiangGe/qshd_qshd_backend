/**
 * 分润规则基本信息
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Modal, Table } from 'antd';
import getPagination from '../../../components/pagination';
import { defaultPlaceData } from '../../../services/workOrder';

const columns = [
	{
		title: '投放点名称',
		dataIndex: 'name',
		key: 'name',
	},
	{
		title: '地址',
		dataIndex: 'address',
		key: 'address'
	},
	{
		title: '设备数',
		dataIndex: 'deviceCount',
		key: 'deviceCount'
	},
];

class PlaceList extends Component {
  state = {}

  componentWillReceiveProps(nextProps) {
    if (nextProps.ownerId !== this.props.ownerId) {
      this.query({ ...defaultPlaceData.query, query: { ownerId: nextProps.ownerId } });
    }
  }
  // 隐藏modal
  onCancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'workOrder/hidePlaceModal',
    });
  }
  pageChange = (current, size) => {
    this.query({ ...defaultPlaceData.query, current, size, query: { } });
  }
  pagesizgeChange = (current, size) => {
    this.query({ ...defaultPlaceData.query, current: 1, size, query: { } });
  }

  // 请求
  query = (payload) => {
    const { dispatch } = this.props;
    dispatch({
        type: 'workOrder/queryPlaceList',
        payload
    });
  }
  rowChange = (keys, rows) => {
    this.setState({ keys, selectedObj: rows[0] });
  };
  submit = () => {
      const { setPlace } = this.props;
      const { selectedObj = {} } = this.state;
      setPlace(selectedObj);
      this.onCancel();
  }

  render() {
    const { workOrder, loading } = this.props;
    const { modalPlaceVisible, placeList, placePagination: { total, current } } = workOrder;
    const { keys = [] } = this.state;
    const rowSelection = {
      type: 'radio', // 限制单选
      onChange: this.rowChange,
      selectedRowKeys: keys
    };
    return (
      <Modal
        visible={modalPlaceVisible}
        onCancel={this.onCancel}
        onOk={this.submit}
        title="添加投放点"
        width={600}
      >
        <Table
          dataSource={placeList}
          columns={columns}
          pagination={getPagination({
            total,
            current,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
          })}
          rowSelection={rowSelection}
          loading={loading.effects['workOrder/queryPlaceList']}
          rowKey="id"
        />
      </Modal>
    );
  }
}

export default connect(({ workOrder, loading }) => ({ workOrder, loading }))(PlaceList);
