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
import PopconfirmCustom from "@/components/PopconfirmCustom"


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
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode',
    },
    {
        title: '添加人名称',
        dataIndex: 'sysUserName',
        key: 'sysUserName'
    },
    {
        title: '是否已禁用',
        dataIndex: 'isDisable',
        key: 'isDisable',
        render: val => val === 0 ? '未禁用' : '已禁用'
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
    renderOpt = (text, {id}) => {
        return <PopconfirmCustom
            title="你确定要删除该电池条码?"
            onPopOk={() => this.props.deleteItem({id})}
        >
            <a style={{ marginLeft: "10px" }}>删除</a>
        </PopconfirmCustom>
    }

    render() {
        // const { deviceGroup, detailData, selectedRowKeys } = this.state;
        const { data } = this.props
        const list = data && data.records ? data.records : []
        return (
            <div>
                <Table
                    // scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={this.columns}
                    // pagination={getPagination({
                    //     current: deviceGroup.pagination.current ? deviceGroup.pagination.current : 1,
                    //     onChange: this.pageChange,
                    //     onShowSizeChange: this.pageSizeChange,
                    //     total: deviceGroup.pagination.total ? deviceGroup.pagination.total : 0
                    // })}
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

