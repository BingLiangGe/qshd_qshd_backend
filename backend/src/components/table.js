/**
 * 自动翻页和size改变自动切换的table
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import _ from 'lodash';
import getPagination from './pagination';
import { isSuccess } from '../configs/error';
import { randomKey } from './filter';
import { tableScrollWidth } from "@/configs/config"

class MyTable extends Component {
    state = {
        dataSource: [],
        current: 1,
        size: 20,
        total: 0
    }

    componentWillMount() {
        this.query();
        this.getPagination();
    }

    componentWillReceiveProps(nextProps) {
        if (!_.isEqual(nextProps.queryData, this.props.queryData)) {
            this.setState({ current: 1 });
        }
    }

    componentWillUpdate(nextProps, nextState) {
        this.getPagination(nextState);
    }

    componentDidUpdate(prevProps, prevState) {
        const { current, size } = this.state;
        const { queryData } = this.props;
        if (!_.isEqual(prevProps.queryData, queryData) || current !== prevState.current || size !== prevState.size) {
            setTimeout(() => {
                this.query();
            }, 0);
        }
    }

    getPagination(state) {
        const { current, total } = state || this.state;
        this.pagination = getPagination({
            current,
            total,
            onChange: this.pageChange,
            onShowSizeChange: this.pagesizgeChange
        });
    }

    defaultState = { ...this.state }

    merge() {
        const { current, size } = this.state;
        const { queryData } = this.props;
        return { ...queryData, current, size };
    }

    async query(msg) {
        let data = null
        if (msg) {
            data = msg
        } else {
            data = this.merge();
            delete data[randomKey];
            if (data.query && data.query[randomKey]) {
                delete data.query[randomKey];
            }
        }

        const res = await this.queryData(data);
        if (isSuccess(res)) {
            const { total, records } = res.data;
            this.setState({
                total,
                dataSource: records
            });
        }
    }

    queryData(data) {
        // 请求数据，需继承实现
    }

    pageChange = current => {
        this.setState({ current });
    }

    pagesizgeChange = (current, size) => {
        this.setState({ size, current: 1 });
    }

    render() {
        const { notShow = [], columns, ...props } = this.props;
        const { dataSource } = this.state;
        const newColumns = (this.columns || columns).filter(c => !notShow.includes(c.key))
        return (
            <Table
                scroll={tableScrollWidth(newColumns.length)}
                dataSource={dataSource}
                columns={newColumns}
                pagination={this.pagination}
                {...props}
            />
        );
    }
}

export default MyTable;
