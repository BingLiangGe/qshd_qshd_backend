/**
 * 订单表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { defaultData } from '../../services/wxList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    /*	{
            title: '用户ID',
            dataIndex: 'id',
            key: 'id'
        },*/
    {
        title: '头像',
        dataIndex: 'avatar',
        key: 'x',
        render: (text) => {
            return (
                <span>
                    <img style={{ width: '30px', verticalAlign: 'bottom' }} src={text} />
                </span>
            );
        },
        width: 120
    },
    {
        title: '用户账号',
        dataIndex: 'account',
        key: 'account',
        render: t => t || "---"
    },
    {
        title: '用户ID',
        dataIndex: 'id',
        key: 'id',
        render: t => t || "---"
    },
    {
        title: '呢称',
        dataIndex: 'nickname',
        key: 'nickname',
        render: t => t || "---"
    },
    {
        title: '联系方式',
        dataIndex: 'mobile',
        key: 'mobile',
        render: t => t || "---"
    },
    {
        title: '注册时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: t => t || "---"
    },
    {
        title: 'openID',
        dataIndex: 'openId',
        key: 'openId',
        render: t => t || "---"
    },
    {
        title: '所在地',
        dataIndex: 'region',
        key: 'region',
        render: t => t || "---"
    },
    {
        title: '性别',
        dataIndex: 'genderDesc',
        key: 'genderDesc',
        render: t => t || "---"
    },
    {
        title: '押金类型',
        dataIndex: 'depositTypeDesc',
        key: 'depositTypeDesc',
        render: t => t || "---"
    },
    {
        title: '是否绑定手机',
        dataIndex: 'bindMobile',
        key: 'bindMobile',
        render: t => t || "---"
    },
    {
        title: '是否绑定微信',
        dataIndex: 'bindWechat',
        key: 'bindWechat',
        render: t => t || "---"
    },
    {
        title: '授权时间',
        dataIndex: 'authorizationTime',
        key: 'authorizationTime',
        render: t => t || "---"
    },
    {
        title: '最后登录时间',
        dataIndex: 'lastLoginTime',
        key: 'lastLoginTime',
        render: t => t || "---"
    },
    {
        title: '是否绑定充值卡',
        dataIndex: 'card',
        key: 'card',
        render: c => c ? '是' : '否'
    },
    {
        title: '钱包余额',
        dataIndex: 'balance',
        key: 'balance',
        render: balance => `￥${balance || 0}`
    },
    {
        title: '实名认证状态',
        dataIndex: 'authenticationType',
        key: 'authenticationType',
        render: t => t === 1 ? "已认证" : "未认证"
    },
    {
        title: '真实姓名',
        dataIndex: 'name',
        key: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '身份证号',
        dataIndex: 'cardNo',
        key: 'cardNo',
        render: t => t !== null ? t : "---"
    },
    {
        title: '实名认证时间',
        dataIndex: 'realNameTime',
        key: 'realNameTime',
        render: t => t !== null ? t : "---"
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
        if (nextProps.wxList.isMoveIn) {
            this.props.dispatch({ type: 'wxList/querySuccess', payload: { isMoveIn: false } });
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
        // if (this.props.agentFlag != 10) {
        //     if (this.props.agentFlag) {
        //         console.dir('ssss')
        //         dispatch({
        //             type: 'wxList/queryAgent',
        //             payload: data
        //         });
        //     } else {
        //         dispatch({
        //             type: 'wxList/query',
        //             payload: data
        //         });
        //     }
        // }
        dispatch({
            type: 'wxList/query',
            payload: data
        });
    }

    pageChange = current => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current },
            selectedRowKeys: []
        });
        this.props.select([])
    }

    renderOpt = (text, record) => {
        return <Link to={`/wxList/${record.id}`}>详情</Link>;
    }

    render() {
        const { wxList, selectedRowKeys } = this.state;
        const { loading } = this.props;

        const rowSelection = {
            selectedRowKeys,
            type: 'radio',
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys });
                this.props.select(selectedRowKeys);
            },
        };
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

                    rowKey="id"
                />
            </div>
        );
    }
}
//{/*loading={loading.effects['wxList/query']}*/}
WxListTable.propTypes = {

};

export default connect(
    ({ wxList, loading }) => ({ wxList, loading, tableDisplay: wxList.tableDisplay })
)(WxListTable);

