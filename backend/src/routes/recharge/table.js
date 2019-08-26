/**
 * 充值表格
 */
import React, { Component } from 'react';
import _ from 'lodash';
import { Table } from 'antd';
import { connect } from 'dva';
import moment from 'moment';
import { defaultData } from '../../services/recharge';
import getPagination from '../../components/pagination';
import { tableScrollWidth } from "@/configs/config"

const columns = [
    {
        title: '充值单号',
        dataIndex: 'chargeNo',
        key: 'chargeNo',
    },
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId'
    },
    {
        title: '用户呢称',
        dataIndex: 'nickName',
        key: 'nickName'
    },
    {
        title: '充值金额',
        dataIndex: 'fee',
        render: text => `￥${text}`,
        key: 'fee',
    },
    {
        title: '优惠金额',
        dataIndex: 'discountMoney',
        render: text => `￥${text}`,
        key: 'discountMoney',
    },
    {
        title: '原价',
        dataIndex: 'oiginalprice',
        render: text => `￥${text}`,
        key: 'oiginalprice',
    },
    {
        title: '充值时间',
        render: (text, record) => {
            return text.payTime && moment(text.payTime).format('YYYY-MM-DD HH:mm:ss');
        },
        key: 'payTime'
    },
    {
        title: '充值类型',
        dataIndex: 'walletType',
        key: 'walletType'
    },
    {
        title: '充值方式',
        render: (text, record) => {
            return text.payType;
        },
        key: 'payType'
    },
    {
        title: '充值状态',
        render: (text, record) => {
            return text.status;
        },
        key: 'status'
    },
];

class rechargeTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: { current: 1, size: 20 }
        };
    }

    componentDidMount() {
        this.query();
    }

    componentWillReceiveProps(nextProps) {
        const { queryData } = this.state;
        if (!_.isEqual(nextProps.query, this.props.query)) {
            this.setState({
                queryData: { ...queryData, current: 1 }
            });
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (!_.isEqual(prevState.queryData, this.state.queryData) || !_.isEqual(prevProps.query, this.props.query)) {
            this.query();
        }
    }

    query() {
        // 请求数据
        const { dispatch, query } = this.props;
        const queryData = { ...query, ...this.state.queryData };
        dispatch({
            type: 'recharge/query',
            payload: queryData
        });
    }


    pageChange = current => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current }
        });
    }

    pageSizeChange = (current, size) => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current: 1, size }
        });
    }

    render() {
        const { recharge, loading } = this.props;
        const newColumns = columns
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={recharge.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: recharge.page || 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.pageSizeChange,
                        total: recharge.total || 0
                    })}
                    loading={loading.effects['recharge/query']}
                    rowKey="id"
                />
            </div>
        );
    }
}

rechargeTable.propTypes = {

};

export default connect(
    ({ recharge, loading }) => ({ recharge, loading })
)(rechargeTable);

