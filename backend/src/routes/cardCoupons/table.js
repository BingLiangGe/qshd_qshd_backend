/*
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import _ from 'lodash';
import getPagination from '../../components/pagination';
import { defaultData } from '../../services/cardCoupons';
import moment from 'moment';

const columns = [
  {
    title: '序号',
    dataIndex: 'index',
    key: 'index',
  },
  {
    title: '卡券类型',
    dataIndex: 'cardType',
    key: 'cardType',
  },
  {
    title: '卡券名称',
    dataIndex: 'title',
    key: 'title',
  },
  {
    title: '卡券有效期',
    render: v => {
      // moment(v.dateEndTimestamp).format('YYYY-MM-DD HH:mm:ss');
      const { dateType, dateBeginTimestamp, dateEndTimestamp, dateFixedBeginTerm, dateFixedTerm } = v;
      if (dateType === 'DATE_TYPE_FIX_TIME_RANGE') {
        return `${moment(dateBeginTimestamp).format('YYYY-MM-DD HH:mm:ss')} - ${moment(dateEndTimestamp).format('YYYY-MM-DD HH:mm:ss')}`;
      } else if (dateType === 'DATE_TYPE_FIX_TERM') {
        return `领取后${dateFixedBeginTerm ? dateFixedBeginTerm : '当'}天生效${dateFixedTerm}天有效`;
      }
    },
  },
  {
    title: '微信',
    render: v => v.dispatchWeb ? '已投放' : '待投放',
    key: 'dispatchWeb'
  },
  {
    title: 'APP',
    render: v => v.dispatchApp ? '已投放' : '待投放',
    key: 'dispatchApp',
  },
  {
    title: '库存',
    dataIndex: 'quantity',
    key: 'quantity'
  },
  {
    title: '操作',
    key: 'opt'
  }
];

class CardTable extends Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      queryData: { ...defaultData.query },
    };
    this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
  }

  componentWillMount() {
    this.query();
  }

  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.query, this.props.query)) {
      const { queryData } = this.state;
      this.setState({ queryData: { ...queryData, current: 1 } });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (!_.isEqual(prevProps.query, this.props.query) || !_.isEqual(prevState.queryData, this.state.queryData)) {
      this.query();
    }
  }

  query() {
    // 请求数据
    const { dispatch, query } = this.props;
    const { queryData } = this.state;
    if (query.reflesh) delete query.reflesh;
    Object.keys(query).forEach(v => {
      if (!query[v]) delete query[v];
    });
    dispatch({
      type: 'cardCoupons/query',
      payload: {
        ...queryData,
        query
      }
    });
  }

  pageChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current, size } });
  }

  pagesizgeChange = (current, size) => {
    this.setState({ queryData: { ...defaultData.query, current: 1, size } });
  }

  renderOpt = (text, record) => {
    return <Link to={`cardCoupons/${record.cardId}`}>详情</Link>;
  }

  render() {
    const { loading, cardCoupons, ...props } = this.props;
    const { pagination: { current, total }, list } = cardCoupons;
    return (
      <div>
        <Table
          dataSource={list}
          columns={this.columns}
          pagination={getPagination({
            total,
            current,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
          })}
          loading={loading.effects['cardCoupons/query']}
          {...props}
          rowKey="id"
        />
      </div>
    );
  }
}

CardTable.propTypes = {

};

export default connect(
  ({ cardCoupons, loading }) => ({ cardCoupons, loading })
)(CardTable);

