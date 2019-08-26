/**
 * 订单表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table, Tooltip } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { defaultData } from '../../services/wxList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '头像',
        dataIndex: 'avatar',
        key: 'x', render: text => {
            return (
                <span>
                    <img style={{ width: '30px' }} src={text} />
                </span>);
        },
        width: 120
    },
    {
        title: '用户ID',
        dataIndex: 'id',
        key: 'id'
    },
    {
        title: '呢称',
        dataIndex: 'nickname',
        key: 'nickname'
    },
    {
        title: 'openID',
        dataIndex: 'openid',
        key: 'openid'
    },
    {
        title: '所在地',
        dataIndex: 'region',
        key: 'region'
    },
    {
        title: '性别',
        dataIndex: 'genderDesc',
        key: 'genderDesc'
    },
    {
        title: '是否绑定手机',
        dataIndex: 'bindMobile',
        key: 'bindMobile'
    },
    {
        title: '注册时间',
        dataIndex: 'ctime',
        key: 'ctime'
    },
    {
        title: '移入时间',
        dataIndex: 'moveInBlackTime',
        key: 'moveInBlackTime'
    },
    {
        title: '拉黑原因',
        dataIndex: 'reason',
        key: 'reason',
        render: t => {
            const text = t && t.length > 10 ? t.substr(0, 10) + "..." : (t || "---")
            return (
                <Tooltip title={t}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
    },
    {
        title: '操作',
        key: 'opt'
    }
];

@onSetItemDecorator
class WxListTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: { ...defaultData.query },
            selectedRowKeys: [],
            wxList: {
                pagination: {
                    current: 1,
                    total: 0
                }
            }
        };
        this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
    }

    componentDidMount() {
        this.query();
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.wxList) {
            this.setState({ wxList: nextProps.wxList });
        }
        if (nextProps.wxList.isMovenOut) {
            this.props.dispatch({ type: 'wxList/querySuccess', payload: { isMovenOut: false } });
            this.query();
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query();
        }
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    onShowSizeChange = (current, size) => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current: 1, size }
        });
    }

    query() {
        // 请求数据
        const { dispatch, query } = this.props;
        const { queryData } = this.state;
        const data = { ...queryData };
        data.query = query;
        dispatch({
            type: 'wxList/query',
            payload: data
        });
    }

    pageChange = current => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current }
        });
    }

    renderOpt = (text, record) => {
        return <Link to={`/wxBlackList/${record.id}`}>详情</Link>;
    }

    render() {
        const { wxList, selectedRowKeys } = this.state;

        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys });
                this.props.select(selectedRowKeys);
            },
        };

        const { loading } = this.props;
        const newColumns = this.getColumns(this.columns)
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={wxList.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: wxList.pagination.current ? wxList.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange,
                        total: wxList.pagination.total ? wxList.pagination.total : 0
                    })}
                    loading={loading.effects['wxList/query']}
                    rowKey="id"
                />
            </div>
        );
    }
}

WxListTable.propTypes = {

};

export default connect(
    ({ wxList, loading }) => ({ wxList, loading })
)(WxListTable);

