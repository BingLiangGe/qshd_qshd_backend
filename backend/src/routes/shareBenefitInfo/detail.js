import React, { Component } from 'react';
import { Card, Row, Col, Table } from 'antd';
import { connect } from 'dva';
import { orderList } from '../../services/shareBenefitInfo';
import { isSuccess } from '../../configs/error';
import getPagination from '../../components/pagination';
import { query } from '../../services/alarm';

const sty = {
  col: {
    // lineHeight: '20px'
  },
  text: {
    fontSize: '14px',
    lineHeight: '20px',
    margin: '10px 0',
  }
};

const columns = [
  { title: '订单号', dataIndex: 'orderNo' },
  { title: '用户昵称', dataIndex: 'userName' },
  { title: '投放点', dataIndex: 'deviceLaunchAreaName' },
  { title: '设备mac', dataIndex: 'mac' },
  { title: '分润比例', dataIndex: 'sharePercentage' },
  { title: '支付费用', dataIndex: 'amount' },
  { title: '订单状态', dataIndex: 'statusDesc' },
];

class ShareBillDetail extends Component {

  state = {
    list: [],
    pagination: {
      current: 1,
      size: 10,
      total: 0,
    },
    queryData: {
      current: 1,
      size: 10,
      query: {
        sheetNo: this.props.params.id,
      }
    }
  }

  componentDidMount() {
    this.query();
  }

  query = async () => {
    const res = await orderList(this.state.queryData);
    if (isSuccess(res)) {
      this.setState({
        list: res.data.records,
        pagination: {
          current: Number(res.data.current) || 1,
          size: Number(res.data.size) || 10,
          total: res.data.total,
        }
      });
    }
  }

  onShowSizeChange = async (current, size) => {
    const { queryData } = this.state;
    await this.setState({
      queryData: { ...queryData, current, size }
    });
    this.query();
  }

  pageChange = async current => {
    const { queryData } = this.state;
    await this.setState({
      queryData: { ...queryData, current }
    });
    this.query();
  }

  render() {
    const title = (
      <p>
        账单列表 / 账单详情
        <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>分润账单由上级审核并支付。若有问题，请及时联系相关人员</span>
      </p>
    );
    const { list, pagination } = this.state;
    const { currentItem } = this.props;
    return (
      <Card title={title}>
        <Row>
          <Col style={sty.text} span={8}>
            <p>账单号：</p>
            <p>{currentItem.sheetNo}</p>
          </Col>
          <Col style={sty.text} span={16}>
            <p>账单状态：</p>
            <p>{currentItem.statusDesc}</p>
          </Col>
          <Col style={sty.text} span={8}>
            <p>账单金额：</p>
            <p>{currentItem.totalMoney}</p>
          </Col>
          <Col style={sty.text} span={8}>
            <p>订单数：</p>
            <p>{pagination.total}</p>
          </Col>
          <Col style={sty.text} span={8}>
            <p>生成时间：</p>
            <p>{currentItem.ctime}</p>
          </Col>
          <h3>订单列表:</h3>
          <Table
            columns={columns}
            dataSource={list}
            pagination={getPagination({
              current: pagination.current ? pagination.current : 1,
              pageSize: Number(pagination.size) || 10,
              onChange: this.pageChange,
              onShowSizeChange: this.onShowSizeChange,
              total: pagination.total ? pagination.total : 0
            })}
          />
        </Row>
      </Card>
    );
  }
}

export default connect(
  ({ shareBenefitInfo }) => ({ currentItem: shareBenefitInfo.currentItem })
)(ShareBillDetail);
