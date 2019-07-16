/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, Row, Col } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from "../../components/dateRange";

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '4.7em'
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
    searchArg: {
        float: 'right',
        width: '100%',
        paddingTop: '10px',
        paddingRight: '1em',
    },
};

export const options = [
    { name: '预警名称', value: 'warningName' },
    { name: '预警设备', value: 'sn' },
    { name: '柜子MAC', value: 'cabinetMac' },
    { name: '柜子名称', value: 'cabinetName' },
    { name: '柜子单元仓', value: 'cabinetIdx' },
];

export const workStatus = [
    { name: '预警状态', value: '' },
    { name: '未处理', value: 0 },
    { name: '处理中', value: 1 },
    { name: '已处理', value: 2 },
];

export const workType = [
    { name: '预警类型', value: '' },
    { name: '硬件故障', value: 1 },
    // { name: '软件故障', value: 2 },
];

export const workLevel = [
    { name: '预警级别', value: '' },
    { name: '常规', value: 1 },
    { name: '低风险', value: 2 },
    { name: '高风险', value: 3 },
    { name: '事故', value: 4 },
];

export const workParameter = [
    { name: '参数', value: "" },
    { name: '电池温度', value: "check_error_CELL_TEMP" },
    { name: '压差', value: "check_error_CELL_VOLTAGE_DIFF" },
	{ name: '放电过度', value: "check_error_BATTERY_DISCHARGE_ABNORMAL" },
    { name: '消防泵备用电池电压', value: "backup_bat_voltage_fire_pump" },
    { name: '工控板备用电池电压', value: "backup_bat_voltage_industrial_control_panel" },
    { name: '消防水箱', value: "water_tanks" },
    { name: '烟感触发', value: "smoke_enable" },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'warningName',
            workStatusKey: '',
            workTypeKey: '',
            workLevelKey: '',
            workParameterKey: '',
            cityMsgKey: '',
            dateRange: dayToMoment(30),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, workTypeKey, workLevelKey, workParameterKey, cityMsgKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            msgStatus: workStatusKey,
            warningType: workTypeKey,
            level: workLevelKey,
            parameter: workParameterKey,
            city: cityMsgKey,
            random: reload === 1 ? Math.random() : undefined,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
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
            key: 'warningName',
            keyWord: undefined,
            workStatusKey: '',
            workTypeKey: '',
            workLevelKey: '',
            workParameterKey: '',
            cityMsgKey: '',
            dateRange: dayToMoment(30),
        }, this.search);
    }

    render() {
        const { key, workStatusKey, workTypeKey, workLevelKey, workParameterKey, cityMsgKey, keyWord, modalVisible, dateRange } = this.state;
        const { keys, exportTitle, earlyWarningRecord: { tableDisplay, cityMsg } } = this.props;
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
                <div style={styles.searchArg}>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={workTypeKey} onChange={v => this.setState({ workTypeKey: v })}>
                            {workType.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={workLevelKey} onChange={v => this.setState({ workLevelKey: v })}>
                            {workLevel.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={cityMsgKey} onChange={v => this.setState({ cityMsgKey: v })}>
                            {cityMsg.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={{ ...styles.select, width: "140px" }} value={workParameterKey} onChange={v => this.setState({ workParameterKey: v })}>
                            {workParameter.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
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
            </div>
        );
    }
}

export default IndexFilter;
