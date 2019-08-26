/**
 * 订单表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { connect } from 'dva';
import moment from 'moment';
import { defaultData } from '../../services/deviceGroup';
import getPagination from '../../components/pagination';
import { tableScrollWidth } from "@/configs/config"


const styles = {
    icon: {
        fontSize: '16px',
        marginRight: '1em'
    }
};

const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        fixed: 'left',
        width: 70,
    },
    {
        title: '分组名称',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: '当前归属',
        dataIndex: 'ownerName',
        key: 'ownerName'
    },
    {
        title: '设备数量',
        dataIndex: 'deviceCount',
        key: 'deviceCount'
    },
    {
        title: '修改时间',
        dataIndex: 'utime',
        key: 'utime'
    },
    {
        title: '操作',
        key: 'opt'
    }
];

class DeviceGroupTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: { ...defaultData.query },
            detailData: null,
            selectedRowKeys: [],
            deviceGroup: {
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
        const { queryData } = this.state;
        const state = {};
        if (nextProps.deviceGroup) {
            state.deviceGroup = nextProps.deviceGroup;
        }
        if (nextProps.query !== this.props.query) {
            state.queryData = { ...queryData, ...nextProps.query };
        }
        this.setState(state);
    }
    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query();
        }
    }

    query() {
        // 请求数据
        const { dispatch } = this.props;
        dispatch({
            type: 'deviceGroup/query',
            payload: this.state.queryData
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
    renderOpt = (text, record) => {
        return <Link to={`/device-group-controller/add/${record.id}`}>详情</Link>;
    }

    render() {
        const { deviceGroup, detailData, selectedRowKeys } = this.state;
        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys });
                this.props.select(selectedRowKeys);
            },
        };
        const newColumns = this.columns
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={deviceGroup.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: deviceGroup.pagination.current ? deviceGroup.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.pageSizeChange,
                        total: deviceGroup.pagination.total ? deviceGroup.pagination.total : 0
                    })}
                    rowKey="id"
                />
            </div>
        );
    }
}

DeviceGroupTable.propTypes = {

};

export default connect(
    ({ deviceGroup, loading }) => ({ deviceGroup, loading })
)(DeviceGroupTable);

