/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { Button, Input, Select, Radio, } from 'antd';
import DateRange, { dayToMoment } from '../../components/dateRange';
import { api as apiPaths } from '../../services/order';
import Export from '../../components/export';
import { columns } from './table';
import StreetSelect from '../../components/areaSelect';

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right'
    },
    select: {
        width: '8em'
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
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    p: {
        align: 'center'
    }
};

export const blwOptions = [
    { name: '订单号', value: 'orderNo' },
    { name: '电池条码', value: 'barSn' },
    { name: 'sno', value: 'sno' },
    // { name: '电池条码', value: 'barCode' },
    { name: '用户ID', value: 'userId' },
    { name: '用户呢称', value: 'userName' },
    { name: '设备MAC', value: 'deviceMac' },
    { name: '租借地点', value: 'leaseLocation' },
    { name: '用户ID', value: 'userId' }
];

export const timeTypeOptions = [
    { name: '订单时长', value: '' },
    { name: '小于1分钟', value: '0-1' },
    { name: '1-5分钟', value: '1-5' },
    { name: '5-10分钟', value: '5-10' },
    { name: '10-15分钟', value: '10-15' },
    { name: '15-20分钟', value: '15-20' },
    { name: '20-25分钟', value: '20-25' },
    { name: '25-30分钟', value: '25-30' },
    { name: '大于30分钟', value: '30-0' },
];

const sels = [
    { name: '全部', value: '' },
    // { name: '支付完成', value: '2' },
    { name: '租赁中', value: '4' },
    { name: '已完成', value: '5' },
    // { name: '退款中', value: '6' },
    // { name: '已退款', value: '7' }
];
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'orderNo',
            timeTypeKey: "",
            keyWord: '',
            status: '',
            dateRange: dayToMoment(1),
        };
    }

    getQueryData(reload) {
        const { keyWord, key, timeTypeKey, dateRange, status } = this.state;
        const province = this.area && this.area.getValue()[0]
        const city = this.area && this.area.getValue()[1]
        const area = this.area && this.area.getValue()[2]
        return {
            province,
            city,
            area,
            [key]: keyWord,
            rentalTimeMin: timeTypeKey.split("-")[0] || "",
            entalTimeMax: Number(timeTypeKey.split("-")[1]) || "",
            status,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' });
    }

    timeTypeChange = key => {
        this.setState({ timeTypeKey: key, keyWord: '' });
    }

    changeRadio = e => {
        this.setState({ status: e.target.value }, this.search);
    }

    search = (reload) => {
        // 收集参数，调用上层
        this.props.query({
            ...this.getQueryData(reload)
        });
    }


    reset = () => {
        //test
        // 清理参数，调用上层
        this.area.setValue([], "", ()=> {
            this.setState({
                key: 'orderNo',
                timeTypeKey: '',
                keyWord: '',
                status: '',
                dateRange: dayToMoment(1)
            }, this.search);
        })
    }

    render() {
        const { key, timeTypeKey, keyWord, dateRange } = this.state;
        const { importKeyWord, exportTitle } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {blwOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />

                    <div style={{ ...styles.dr, ...styles.but, width: "13em" }}>
                        <StreetSelect
                            ref={d => this.area = d}
                            placeholder="请选择所属行政区"
                        />
                    </div>

                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        style={{ ...styles.dr, ...styles.but }}
                        onChange={this.dateChange}
                    />

                    <div style={styles.dr}>
                        <Select style={styles.select} value={timeTypeKey} onChange={this.timeTypeChange}>
                            {timeTypeOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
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
                {importKeyWord ? null : (
                    <div style={styles.rd}>
                        <RadioGroup value={this.state.status} onChange={this.changeRadio}>
                            {sels.map(v => <RadioButton value={v.value} >{v.name}</RadioButton>)}
                        </RadioGroup>
                        <div style={styles.s}>
                            <Export
                                columns={columns}
                                title={exportTitle}
                                queryData={this.getQueryData()}
                            // ids={123}
                            />
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
