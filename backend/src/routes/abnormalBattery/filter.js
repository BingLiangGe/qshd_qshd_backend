/**
 * Created by C:\Users\admin on 2019/01/25.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from '../../components/dateRange';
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
        borderLeft: '1px solid #ccc',
        paddingRight: "1em",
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
    { name: '电池条码', value: 'orderBaSn' },
    { name: '站点名称', value: 'deviceSnoName' },
    // { name: '负责人', value: 'username' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '正常', value: 8 },
    { name: '故障', value: 6 },
    { name: '告警', value: 9 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'orderBaSn',
            dateRange: "",
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    getQueryData(reload) {
        const { key, keyWord, dateRange } = this.state;
        return {
            [key]: keyWord,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            random: reload === 1 ? Math.random() : undefined,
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
            key: 'orderBaSn',
            keyWord: undefined,
            dateRange: ['', ''],
        }, this.search);
    }

    render() {
        const { key, keyWord, dateRange } = this.state;
        const { keys, exportTitle, abnormalBattery: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
            </div>
        );
    }
}

export default IndexFilter;
