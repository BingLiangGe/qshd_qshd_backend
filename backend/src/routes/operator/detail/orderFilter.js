/**
 * 设备筛选
 */
import React from 'react';
import { Button, Input, Select } from 'antd';
import Filter, { styles } from '../../../components/filter';
import DateRange from '../../../components/dateRange';
import { options } from '../../order/filter';
import FilterBottons from "@/components/FilterBottons"

class DeviceFilter extends Filter {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'orderNo',
            keyWord: '',
            dateRange: props.defaultDate
        };
        this.defaultState = {
            key: 'orderNo',
            keyWord: '',
            dateRange: props.defaultDate
        };
    }

    // defaultState = { ...this.state }

    pretreatment(data) {
        if (data.keyWord) {
            data[data.key] = data.keyWord;
            delete data.key;
            delete data.keyWord;
        }
        if (data.dateRange && data.dateRange.length) {
            data.beginTime = data.dateRange[0].format('YYYY-MM-DD HH:mm:ss');
            data.endTime = data.dateRange[1].format('YYYY-MM-DD HH:mm:ss');
        }
        delete data.dateRange;
        return data;
    }

    render() {
        const { key, keyWord, dateRange } = this.state;
        return (
            <div style={styles.searchBox}>
                <Select style={styles.select} value={key} onChange={key => this.setState({ key })}>
                    {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                </Select>
                <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                <div style={styles.dr} >
                    <DateRange value={dateRange} onChange={v => this.setState({ dateRange: v })} defaultRange={[1, 7, 30, 0]} />
                </div>

                <div style={styles.s}>
                    <FilterBottons search={this.search} reset={this.reset} />
                </div>
            </div>
        );
    }
}

export default DeviceFilter;
