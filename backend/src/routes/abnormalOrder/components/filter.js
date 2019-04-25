import React, { Component } from 'react';
import { Select, Button, Input } from 'antd';
import { connect } from 'dva';
import DateRange, { dayToMoment } from '../../../components/dateRange';
import Export from '../../../components/export';
import { columns } from './table';

const Option = Select.Option;
const flagOptions = [
    { label: '订单号', value: 'orderNo' },
    { label: '用户ID', value: 'userId' }
];

const sty = {
    container: {
    },
    flexWrapper: {
        display: 'flex',
        alignItems: 'center',
        padding: 15,
    },
    select: {
        flex: '0 0 10%',
        minWidth: '50px',
        marginRight: '1em',
    },
    input: {
        flex: '0 0 20%',
        marginRight: '1em',
    },
    searchBtn: {
        marginRight: '1em',
    },
    exportBtn: {
        display: 'flex',
        justifyContent: 'flex-end',
        marginBottom: 5,
        marginRight: 15,
    }
};

@connect(({ abnormalOrder }) => ({ abnormalOrder }))
export default class Filter extends Component {

    state = {
        keyword: '',
        flag: 'orderNo',
        dateRange: dayToMoment(0),
    }


    flagChange = flag => {
        this.setState({
            flag,
        });
    }

    inputChange = e => {
        this.setState({
            keyword: e.target.value.replace(/(^\s*)|(\s*$)/g, ""),
        });
    }

    dateChage = (dateRange) => {
        // console.log(dateRange[0].format('YYYY-MM-DD HH:mm:ss'), dateRange[1].format('YYYY-MM-DD HH:mm:ss'));
        this.setState({ dateRange });
    }

    search = () => {
        const { dispatch } = this.props;
        const { flag, keyword, dateRange } = this.state;
        dispatch({
            type: 'abnormalOrder/queryList',
            payload: {
                [flag]: keyword,
                beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
                endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
                currentPage: 1,
            }
        });
    }

    reset = async () => {
        const { dispatch } = this.props;
        this.dateRange.reset();
        await this.setState({
            flag: 'orderNo',
            keyword: '',
        });
        dispatch({
            type: 'abnormalOrder/queryList',
            payload: {
                beginTime: '',
                endTime: '',
                currentPage: 1,
                pagesize: 20,
            }
        });
    }

    getQueryData = () => {
        const { dispatch } = this.props;
        const { flag, keyword, dateRange } = this.state;
        return {
            [flag]: keyword,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
            status: -2,
        };
    }

    render() {
        const { keyword, flag, dateRange } = this.state;
        const { abnormalOrder: { selectedRowKeys }, exportTitle } = this.props;
        return (
            <div style={sty.container}>
                <div style={sty.flexWrapper}>
                    <Select
                        style={sty.select}
                        value={flag}
                        onChange={this.flagChange}
                    >
                        {flagOptions.map(f => (<Option value={f.value}>{f.label}</Option>))}
                    </Select>
                    <Input
                        onPressEnter={this.search}
                        style={sty.input}
                        placeholder="请输入关键字"
                        onChange={this.inputChange}
                        value={keyword}
                    />
                    <DateRange
                        ref={n => this.dateRange = n}
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        onChange={this.dateChage}
                    />
                    <div style={{ flex: 1 }} />
                    <Button
                        type="primary"
                        icon="search"
                        style={sty.searchBtn}
                        className="search"
                        onClick={this.search}
                    >搜索</Button>
                    <Button
                        icon="sync"
                        onClick={this.reset}
                    >重置</Button>
                </div>
                <div style={sty.exportBtn}>
                    {/* <Button
            icon="export"
            className="opt-but"
            onClick={this.reset}
          >导出</Button> */}

                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        ids={selectedRowKeys}
                    // custom={false}
                    />
                </div>
            </div>
        );
    }
}

