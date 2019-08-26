/**
 * 反馈表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import _ from 'lodash';
import getPagination from '../../components/pagination';
import { tableScrollWidth } from "@/configs/config"

const columns = [
    {
        title: '订单编号',
        dataIndex: 'orderNo',
        key: 'orderNo',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '类型',
        dataIndex: 'orderTypeDesc',
        key: 'orderTypeDesc',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '状态',
        dataIndex: 'pinStatus',
        key: 'pinStatus',
        render: (text) => text === 1 ? "新生成" : text === 2 ? "已领用" : text === 3 ? "已消费" : text === 4 ? "已过期" : "---"
    },
    {
        title: '创建时间',
        dataIndex: 'ctime',
        render: (text) => {
            return moment(text).format('YYYY-MM-DD HH:mm:ss');
        },
        key: 'ctime',
    },
    {
        title: '用户id',
        dataIndex: 'userId',
        key: 'userId',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '用户昵称',
        dataIndex: 'userNickName',
        key: 'userNickName',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '站点',
        dataIndex: 'cabinetName',
        key: 'cabinetName',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '借出电池',
        dataIndex: 'outBarSn',
        key: 'outBarSn',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '借出状态',
        dataIndex: 'outOrderStatusStr',
        key: 'outOrderStatusStr',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    // {
    // 	title: '网络状态',
    // 	dataIndex: 'isOnline',
    // 	key: 'isOnline',
    // 	render: (text) => {
    // 		return text === 0 ? "离线" : text === 1 ? "在线" : "---"
    // 	},
    // },
    {
        title: '归还电池',
        dataIndex: 'inBarSn',
        key: 'inBarSn',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    {
        title: '归还状态',
        dataIndex: 'inOrderStatusStr',
        key: 'inOrderStatusStr',
        render: (text) => {
            return text && text !== "null" ? text : "---"
        },
    },
    // {
    // 	title: '更新时间',
    // 	dataIndex: 'utime',
    // 	render: (text) => {
    // 		return moment(text).format('YYYY-MM-DD HH:mm:ss');
    // 	},
    // 	key: 'utime'
    // },
    // {
    // 	title: '操作',
    // 	key: 'opt'
    // }
];

class pinListTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            current: 1,
            size: 20,
        };
        this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
    }

    componentWillMount() {
        this.query();
    }

    componentWillReceiveProps(nextProps) {
        if (!_.isEqual(nextProps.queryData, this.props.queryData)) {
            this.setState({ current: 1 });
        }
    }
    componentDidUpdate(prevProps, prevState) {
        const { current, size } = this.state;
        const { queryData } = this.props;
        if (!_.isEqual(prevProps.queryData, queryData) || current !== prevState.current || size !== prevState.size) {
            this.query();
        }
    }

    query() {
        const { dispatch, queryData } = this.props;
        const { current, size } = this.state;
        dispatch({
            type: 'pinList/query',
            payload: { current, size, query: queryData }
        });
    }

    pageChange = current => {
        console.log(current)
        this.setState({ current });
    }
    sizeChange = (current, size) => {
        this.setState({ current: 1, size });
    }
    renderOpt = (text, record) => {
        return <Link to={`pinList/${record.id}/${record.isMobile}`}>详情</Link>;
    }

    render() {
        const { pinList, loading } = this.props;
        const { list, pagination: { current, total } } = pinList;
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(this.columns.length)}
                    dataSource={list}
                    columns={this.columns}
                    pagination={getPagination({
                        total,
                        current,
                        onChange: this.pageChange,
                        onShowSizeChange: this.sizeChange,
                    })}
                    loading={loading.effects['pinList/query']}
                    rowKey="1015451436232424920"
                />
            </div>
        );
    }
}

pinListTable.propTypes = {

};

export default connect(
    ({ pinList, loading }) => ({ pinList, loading })
)(pinListTable);

