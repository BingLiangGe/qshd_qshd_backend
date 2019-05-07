import React, { Component } from 'react';
import { Button, Select, Input } from 'antd';
import { connect } from 'dva';
import DateRange, { dayToMoment } from '../../../components/dateRange';

const Option = Select.Option;

const sty = {
    container: {
        display: 'flex',
        padding: 10,
    },
    input: {
        width: '20em',
        marginLeft: '1em',
    },
    btn: {
        marginRight: '1em',
    }
};

const options = [
    {
        title: '订单号',
        dataIndex: 'orderNo',
    },
    {
        title: '用户手机',
        dataIndex: 'userMobile',
    },
];

@connect(
    ({ refund }) => ({ refund })
)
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
        this.props.dispatch({
            type: 'refund/updateState',
            payload: {
                flag
            }
        });
    }

    inputChange = e => {
        this.setState({
            keyword: e.target.value.replace(/(^\s*)|(\s*$)/g, ""),
        });
        this.props.dispatch({
            type: 'refund/updateState',
            payload: {
                keyword: e.target.value.replace(/(^\s*)|(\s*$)/g, ""),
            }
        });
    }

    dateChage = (dateRange) => {
        this.setState({ dateRange });
        this.props.dispatch({
            type: 'refund/updateState',
            payload: {
                dateRange,
            }
        });
    }

    search = () => {
        const { dispatch } = this.props;
        const { flag, keyword, dateRange } = this.state;
        const pr = {};
        options.forEach(o => {
            if (o.dataIndex !== flag) {
                pr[o.dataIndex] = null;
            }
        });

        dispatch({
            type: 'refund/query',
            payload: {
                query: {
                    [flag]: keyword,
                    ...pr,
                    startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH: mm: ss') : '',
                    endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
                }
            }
        });
    }

    reset = async () => {
        this.dateRange.reset();
        await this.setState({
            flag: 'orderNo',
            keyword: '',
            dateRange: [],
        });
        this.search();
    }

    render() {
        const { keyword, flag, dateRange } = this.state;
        return (
            <div style={sty.container}>
                <Select
                    style={{ width: '9em' }}
                    value={flag}
                    onChange={this.flagChange}
                >
                    {options.map((c) => (<Option value={c.dataIndex}>{c.title}</Option>))}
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
                    style={{ marginLeft: '1em' }}
                />
                <div style={{ flex: 1 }} />
                <Button
                    type="primary"
                    style={sty.btn}
                    icon="search"
                    className="search"
                    onClick={this.search}
                >
                    搜索
        </Button>
                <Button
                    icon="sync"
                    onClick={this.reset}
                >
                    重置
        </Button>
            </div>
        );
    }
}
