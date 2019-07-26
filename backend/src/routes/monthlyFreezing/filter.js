/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from '../../components/dateRange';
import PermissionControl from '../../components/permissionControl';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '3.7em'
    },
    main2: {
        marginBottom: '1em'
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

export const workStatus1 = [//0 待开始 1 已结束 2进行中
    { name: '进行状态', value: '' },
    { name: '待开始', value: 3 },
    { name: '已结束', value: 1 },
    { name: '进行中', value: 2 },
];

let workStatus2 = [
    { name: '活动地区', value: '' },
    { name: '全地区', value: '全地区' },
];

export const options = [
    { name: '用户呢称', value: 'userName' },
    { name: '用户ID', value: 'userId' }
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userName',
            workStatus1Key: '',
            workStatus2Key: '',
            dateRange: dayToMoment(0),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatus1Key, workStatus2Key, dateRange } = this.state;
        return {
            [key]: keyWord,
            stat: workStatus1Key,
            city: workStatus2Key,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的选项');
        }
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: "" });
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'userName',
            keyWord: undefined,
            workStatus1Key: '',
            workStatus2Key: '',
            dateRange: dayToMoment(0)
        }, this.search);
    }

    render() {
        const { key, workStatus1Key, workStatus2Key, keyWord, modalVisible, dateRange } = this.state;
        const { keys, status, monthlyFreezing: { tableDisplay, list, cityMsg } } = this.props;
        if (cityMsg && cityMsg.length) {
            workStatus2 = [...workStatus2, ...cityMsg];
        }
        return (
            <div style={status === 1 ? styles.main2 : styles.main}>
                <div style={styles.searchBox}>
                    {
                        status === 1 ?
                            <span>
                                <Select style={styles.select} value={key} onChange={this.keyChange}>
                                    {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                                <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                            </span>
                            :
                            <Select style={styles.select} value={workStatus1Key} onChange={v => this.setState({ workStatus1Key: v, keyWord: undefined })}>
                                {workStatus1.map(o => <Option value={o.value}>{o.name}</Option>)}
                            </Select>
                    }
                    {/* <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} /> */}

                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatus2Key} onChange={v => this.setState({ workStatus2Key: v })}>
                            {workStatus2.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                {status === 1 ? null : <div style={styles.rd}>
                    <PermissionControl url="/sysConfPackage/add">
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={() => this.props.add()}
                            icon="plus"
                            className="opt-but"
                        >
                            新增
						</Button>
                    </PermissionControl>
                </div>}

            </div>
        );
    }
}

export default IndexFilter;
