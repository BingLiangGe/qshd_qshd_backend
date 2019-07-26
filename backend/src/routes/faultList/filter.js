/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, Input, message, Select } from 'antd';
import { defaultData, api as apiPath } from '../../services/alarm';
import DateRange, { dayToMoment } from '../../components/dateRange';
import { api } from '../../services/feedback';
import { isReleaseVersion } from '../../components/permissionControl';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '2em'
    },
    bv: {
        float: 'right'
    },
    select: {
        width: '10em'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em',
        borderLeft: '1px solid #ccc'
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
        padding: '10px'
    }
};

export const options = [
    { name: '设备MAC', value: 'deviceMac' },
    { name: '设备序列号', value: 'deviceSno' },
    // { name: '设备名称', value: 'deviceName' },
    // { name: '投放点', value: 'deviceLaunchArea' }
];

export const options2 = [
    { name: '设备MAC', value: 'deviceMac' },
    { name: '设备序列号', value: 'deviceSno' },
];

let alarmName = [
    { name: '告警名称', value: '' }
];

const alarmType = [
    { name: '故障状态', value: '' },
    { name: '未修复', value: 0 },
    { name: '已修复', value: 1 }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'deviceMac',
            alarmNameKey: '',
            status: '',
            keyWord: '',
            // dateRange: dayToMoment(7)
        };
        this.defaultState = { ...this.state };
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.fault.alarmNameList !== this.props.fault.alarmNameList) {
            alarmName = [{ name: '告警名称', value: '' }];
            nextProps.fault.alarmNameList.forEach(d => {
                alarmName.push({ name: d, value: d });
            });
        }
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' });
    }

    alarmNameKeyChange = key => {
        this.setState({ alarmNameKey: key });
    }

    alarmTypeKeyChange = key => {
        this.setState({ status: key });
    }

    search = () => {
        // 收集参数，调用上层
        const { key, alarmNameKey, status } = this.state;
        const { user: { permissions = [] } } = this.props;
        const isRelease = isReleaseVersion(permissions, api.queryUser);
        const pr = {};
        (isRelease ? options : options2).forEach(o => {
            if (o.value !== key) {
                pr[o.value] = null;
            }
        });
        this.props.query({
            [key]: this.state.keyWord,
            ...pr,
            deviceAlramName: alarmNameKey,
            status,
            currentPage: 1,
        });
    }

    showAddModal = () => {
        this.props.dispatch({
            type: 'device/set',
            payload: {
                isShowAdd: true
            }
        });
    }


    reset = () => {
        const { key } = this.state;
        // 清理参数，调用上层
        this.setState({ ...this.defaultState });
        this.props.query({
            [key]: '',
            alarmNameKey: '',
            status: '',
            ...defaultData.query
        });
    }

    changeToWorkOrder = () => {
        const { dispatch, fault: { selectedKeys } } = this.props;
        if (!selectedKeys.length) {
            message.warn('请先选择故障项!');
            return;
        }
        dispatch({
            type: 'fault/toWorkOrder',
            payload: { deviceAlarmIds: selectedKeys },
        });
    }

    // dateChange = dateRange => {
    // 	this.setState({ dateRange });
    // }

    render() {
        const { key, status, keyWord } = this.state;
        const { user: { permissions = [] } } = this.props;
        const isRelease = isReleaseVersion(permissions, api.queryUser);
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {(isRelease ? options : options2).map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />

                    {/* <div style={styles.dr}>
						<Select style={styles.select} value={alarmNameKey} onChange={this.alarmNameKeyChange}>
							{alarmName.map(o => <Option value={o.value}>{o.name}</Option>)}
						</Select>
					</div> */}

                    <div style={styles.dr} >
                        <Select style={styles.select} value={status} onChange={this.alarmTypeKeyChange}>
                            {alarmType.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    {/* <DateRange
						defaultRange={[7, 30]}
						value={dateRange}
						style={styles.dr}
						onChange={this.dateChange}
					/> */}

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                {isRelease &&
                    <div style={{ clear: 'both', overflow: 'hidden', paddingRight: 15, marginBottom: '-15px' }}>
                        {/* <Button style={{ float: 'right', margin: '1em 0', marginLeft: '1em' }}>删除</Button> */}
                        <Button
                            onClick={this.changeToWorkOrder}
                            style={{ float: 'right' }}
                        >
                            转为工单
					</Button>
                    </div>
                }
            </div>
        );
    }
}

export default connect(
    ({ fault, app }) => ({ fault, user: app.user })
)(Filter);
