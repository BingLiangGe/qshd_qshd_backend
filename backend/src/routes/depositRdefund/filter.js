/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from "../../components/dateRange";
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '3.7em'
    },
    select: {
        width: '10em'
    },
    input: {
        width: '16em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em',
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px'
    }
};

export const options = [
    { name: '押金单号', value: 'tradeNo' },
    { name: '用户ID', value: 'userId' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '成功', value: "SUCCESS" },
    { name: '失败', value: "FAIL" },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'tradeNo',
            workStatusKey: '',
            dateRange: dayToMoment(0),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            code: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'tradeNo',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: dayToMoment(0),
        }, this.search);
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, depositRdefund: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
            </div>
        );
    }
}

export default IndexFilter;
