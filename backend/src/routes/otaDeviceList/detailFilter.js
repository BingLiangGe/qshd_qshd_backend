/**
 * Created by C:\Users\admin on 2019/04/03.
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

// export const options = [
// 	{ name: '设备MAC', value: 'mac' },
// 	{ name: '设备ID', value: 'aaaa' },
// ];

export const workStatus = [
    { name: '类型', value: null },
    { name: '心跳', value: 0 },
    { name: '订单', value: 1 },
    { name: '离线', value: 2 },
    { name: '在线', value: 3 },
    { name: '其它', value: 4 },
    { name: '异常', value: 5 },
];

export const workStatusFrom = [
    { name: '来自哪里', value: null },
    { name: '柜子', value: 0 },
    { name: '服务器', value: 1 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'mac',
            workStatusKey: null,
            workStatusKeyFrom: null,
            dateRange: dayToMoment(1),
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, workStatusKeyFrom, dateRange } = this.state;
        return {
            // [key]: keyWord,
            log_from: workStatusKeyFrom,
            log_type: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
        };
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的选项');
        }
    }

    delete = () => {
        const { keys } = this.props;
        // this.setState({ modalVisible: false });
        // this.props.delete(keys);
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'mac',
            keyWord: undefined,
            workStatusKey: null,
            workStatusKeyFrom: null,
            dateRange: dayToMoment(1),
        }, this.search);
    }

    render() {
        const { key, workStatusKey, workStatusKeyFrom, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, otaDeviceList: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    {/* <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
						{options.map(o => <Option value={o.value}>{o.name}</Option>)}
					</Select> */}
                    {/* <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g,"") })} /> */}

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

                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKeyFrom} onChange={v => this.setState({ workStatusKeyFrom: v })}>
                            {workStatusFrom.map(o => <Option value={o.value}>{o.name}</Option>)}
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
