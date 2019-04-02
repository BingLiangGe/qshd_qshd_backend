/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import PermissionControl from '../../components/permissionControl';
import DateRange, { dayToMoment } from '../../components/dateRange';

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
    { name: '规则SNO', value: 'otaRuleSno' },
    { name: '固件ID', value: 'packageId' },
];

export const workStatus = [
    { name: '规则类型', value: '' },
    { name: '所有', value: "0" },
    { name: '按照城市', value: "1" },
    { name: '按照规则mac', value: "2" },
];

class RulesFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'otaRuleSno',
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
            otaRuleType: workStatusKey,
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
            type: "firmwareUpdate/deleteRule",
            payload: keys,
            callback: () => {
                this.setState({ modalVisible: false });
            }
        })
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        console.log(data);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'otaRuleSno',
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

                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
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
                <div style={styles.rd}>
                    {/* <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    /> */}
                    <PermissionControl url="/device/cabinet/otarule/create">
                        <Button onClick={this.props.new} style={styles.but} icon="plus" className="opt-but">添加规则</Button>
                    </PermissionControl>
                    <PermissionControl url="/device/cabinet/otarule/deleted">
                        <Button
                            onClick={this.openModal}
                            icon="delete"
                            className="opt-but"
                            loading={loading.effects["firmwareUpdate/deleteRule"]}
                        >
                            删除规则
						</Button>
                    </PermissionControl>
                </div>
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    confirmLoading={loading.effects["firmwareUpdate/deleteRule"]}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                    centered={true}
                >
                    <div style={{textAlign: "center"}}>
                        确定要删除所选的规则SNO为:<br/> {
                            keys.map((item, idx) => {
                                return (
                                    <span>
                                        <span style={{ color: "red" }}>{item}</span><span>{idx !== keys.length - 1 ? " , " : ""}</span>
                                    </span>
                                )
                            })
                        } <br/>吗？
                    </div>
                </Modal>
            </div>
        );
    }
}

export default RulesFilter;
