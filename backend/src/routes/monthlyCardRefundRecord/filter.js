/**
 * Created by C:\Users\admin on 2019/02/13.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FilterBottons from "@/components/FilterBottons"
import { keyInputChange } from "@/utils/util"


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
    { name: '用户ID', value: 'userId' },
    { name: '月卡单号', value: 'orderNo' },
];

let workStatus = [
    { name: '活动地区', value: '' },
    { name: '全地区', value: '全地区' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
            workStatusKey: '',
            dateRange: dayToMoment(0),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            city: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'userId',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: dayToMoment(0),
        }, this.search);
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, monthlyCardRefundRecord: { tableDisplay }, monthlyFreezing: { cityMsg } } = this.props;
        if (cityMsg && cityMsg.length) {
            workStatus = [...workStatus, ...cityMsg];
        }
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={(e) => { this.setState({ keyWord: keyInputChange(e, { int: this.state.key === "userId" }) }) }} />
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
                <div style={styles.rd}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />
                </div>
            </div>
        );
    }
}

export default IndexFilter;
