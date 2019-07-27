/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message, Radio } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import PermissionControl from '../../components/permissionControl';
import DateRange, { dayToMoment } from '../../components/dateRange';

const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;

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
    { name: '固件ID', value: 'id' },
    { name: '版本名称', value: 'name' },
    { name: '版本号', value: 'version' },
];

export const workStatus = [
    { name: '全部', value: '' },
    { name: '柜子apk', value: 0 },
    { name: '单元仓固件', value: 1 },
    { name: '消防固件', value: 2 },
    { name: '系统固件', value: 3 },
    { name: '水泵固件', value: 4 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'id',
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
            [key]: keyWord,
            type: workStatusKey,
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
        const { keys, dispatch } = this.props;
        console.log(keys)
        dispatch({
            type: "firmwareUpdate/remove",
            payload: keys,
            callback: () => {
                this.setState({ modalVisible: false });
            }
        })
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'id',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: dayToMoment(0),
        }, this.search);
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, firmwareUpdate: { tableDisplay }, loading } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />

                    {/* <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div> */}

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
                <div style={{ ...styles.rd, width: "100%" }}>
                    {/* <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    /> */}

                    <div style={{ float: "left" }}>
                        <RadioGroup value={workStatusKey} onChange={v => this.setState({ workStatusKey: v.target.value }, ()=> { this.search()})}>
                            {workStatus.map(o => <RadioButton value={o.value}>{o.name}</RadioButton>)}
                        </RadioGroup>
                    </div>
                    <div style={styles.s}>
                        <PermissionControl url="/device/cabinet/ota/package/create">
                            <Button onClick={this.props.new} style={styles.but} icon="plus" className="opt-but">添加</Button>
                        </PermissionControl>
                        <PermissionControl url="/device/cabinet/ota/package/delete">
                            <Button
                                onClick={this.openModal}
                                icon="delete"
                                className="opt-but"
                                loading={loading.effects["firmwareUpdate/remove"]}
                            >
                                删除
						</Button>
                        </PermissionControl>
                    </div>
                </div>
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    confirmLoading={loading.effects["firmwareUpdate/remove"]}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                    centered={true}
                >
                    <div style={{ textAlign: "center" }}>
                        确定要删除所选的固件ID为:<br /> {
                            keys.map((item, idx) => {
                                return (
                                    <span>
                                        <span style={{ color: "red" }}>{item}</span><span>{idx !== keys.length - 1 ? " , " : ""}</span>
                                    </span>
                                )
                            })
                        } <br />吗？
                    </div>
                </Modal>
            </div>
        );
    }
}

export default IndexFilter;
