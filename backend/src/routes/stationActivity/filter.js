/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message, Row, Col } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import Pc from "../../components/permissionControl";
import { api } from "../../services/stationActivity"
import DateRange, { dayToMoment } from "../../components/dateRange";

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
    },
};

export const options = [
    { name: '活动名称', value: 'name' },
    // { name: '活动地区', value: 'city' },
];

export const workStatus = [// 1 待审核  2 待上线 3 已上线 4 已结束 5 已拒绝
    { name: '活动状态', value: '' },
    { name: '待审核', value: 1 },
    { name: '待上线', value: 2 },
    { name: '已上线', value: 3 },
    { name: '已结束', value: 4 },
    { name: '已拒绝', value: 5 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
            workStatusKey: '',
            dateRange: dayToMoment(0),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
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

    dateChange = dateRange => {
        this.setState({ dateRange });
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
            workStatusKey: '',
            dateRange: dayToMoment(0),
        }, this.search);
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, stationActivity: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

                    <div style={styles.dr}>
                        <DateRange
                            defaultRange={[1, 7, 30, 0]}
                            value={dateRange}
                            style={styles.dr}
                            onChange={this.dateChange}
                        />
                    </div>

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
                <div style={{ ...styles.s, marginTop: "10px" }}>
                    <Pc url={api.create}>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={() => this.props.add()}
                            icon="plus"
                            className="opt-but"
                        >
                            添加活动
						</Button>
                    </Pc>
                </div>
            </div>
        );
    }
}

export default IndexFilter;
