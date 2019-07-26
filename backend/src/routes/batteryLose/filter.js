/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import { Link } from 'dva/router';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from "../../components/dateRange";
import Pc from "../../components/permissionControl";
import { api } from "../../services/batteryLose";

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
    { name: '订单号', value: 'orderNo' },
    { name: '用户昵称', value: 'userName' },
    { name: '电池SN码', value: 'sno' },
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
            key: 'orderNo',
            workStatusKey: '',
            dateRange: dayToMoment(0),
        };
    }
    dateChange = dateRange => {
        this.setState({ dateRange });
    }
    getQueryData(reload) {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord || undefined,
            status: workStatusKey || undefined,
            search: key || undefined,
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
        var i = this.getQueryData(reload);
        this.props.query(i);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'orderNo',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: dayToMoment(0)
        }, this.search);
    }

    showRestoreModal = () => {
        const { keys, modalToggle, batteryLose: { list } } = this.props
        if (!keys.length) {
            message.warning("请先选择订单!")
            return
        }
        const record = list.filter(_ => _.id === keys[0])[0]
        modalToggle({ args: record, pageType: 1 })
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, batteryLose: { tableDisplay } } = this.props;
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
                    <div style={styles.s}>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={this.search}
                            icon="search"
                            className="search"
                        >搜索</Button>
                        <Button onClick={this.reset} icon="sync">重置</Button>
                    </div>
                </div>
                <div style={styles.rd}>
                    <Pc url={api.audit}>
                        <Link to={`/batteryLoseApplayList`}>申请列表</Link>
                    </Pc>
                </div>
                <div style={styles.rd}>
                    <Pc url={api.apply}>
                        <Button onClick={this.showRestoreModal} className="opt-but">恢复账号</Button>
                    </Pc>
                </div>
            </div >
        );
    }
}

export default IndexFilter;
