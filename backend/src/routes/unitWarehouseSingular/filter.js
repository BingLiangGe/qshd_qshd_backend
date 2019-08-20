/**
 * Created by C:\Users\admin on 2019/07/24.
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
    { name: '换电柜名称', value: 'name' },
    { name: '柜子mac', value: 'mac' },
];

export const workStatus = [
    { name: '无 -> 有', value: 0 },
    { name: '有 -> 无', value: 1 },
    { name: '有', value: 2 },
    { name: '无', value: 3 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
            CANWorkStatusKey: '',
            batteryWorkStatusKey: '',
            switchWorkStatusKey: '',
            connectWorkStatusKey: '',
            dateRange: dayToMoment(1),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, CANWorkStatusKey, batteryWorkStatusKey, switchWorkStatusKey, connectWorkStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            changeType: CANWorkStatusKey,
            batteryType: batteryWorkStatusKey,
            switchType: switchWorkStatusKey,
            connectType: connectWorkStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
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
            key: 'name',
            keyWord: undefined,
            CANWorkStatusKey: '',
            batteryWorkStatusKey: '',
            switchWorkStatusKey: '',
            connectWorkStatusKey: '',
            dateRange: dayToMoment(7),
        }, this.search);
    }

    render() {
        const { key, CANWorkStatusKey, batteryWorkStatusKey, switchWorkStatusKey, connectWorkStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, unitWarehouseSingular: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                    <div style={styles.dr}>
                        <DateRange
                            defaultRange={[1, 7, 30, 0]}
                            value={dateRange}
                            onChange={range => this.setState({ dateRange: range })}
                            style={{ display: 'inline' }}
                        />
                    </div>

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.searchBox}>
                    <div style={{ ...styles.dr, paddingLeft: "0" }}>
                        <Select style={styles.select} value={CANWorkStatusKey} onChange={v => this.setState({ CANWorkStatusKey: v })}>
                            {[{ name: 'CAN变化', value: '' }, ...workStatus].map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={batteryWorkStatusKey} onChange={v => this.setState({ batteryWorkStatusKey: v })}>
                            {[{ name: '电池变化', value: '' }, ...workStatus].map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={switchWorkStatusKey} onChange={v => this.setState({ switchWorkStatusKey: v })}>
                            {[{ name: '行程开关变化', value: '' }, ...workStatus].map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={connectWorkStatusKey} onChange={v => this.setState({ connectWorkStatusKey: v })}>
                            {[{ name: '电池通讯变化', value: '' }, ...workStatus].map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                </div>
                <div style={styles.s}>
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
