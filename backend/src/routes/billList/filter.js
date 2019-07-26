import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Input, Modal, Select, DatePicker, Radio } from 'antd';
import { defaultData } from '../../services/feedback';
import moment from 'moment';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FilterBottons from "@/components/FilterBottons"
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
    head: {
        display: 'inline-block',
        fontSize: '18px',
        paddingLeft: '15px',
        marginRight: '70px'
    },
    tab: {
        display: 'inline-block'
    }
};

const options = [
    { name: '分润对象', value: 'operatorName' },
    { name: '账单号', value: 'sheetNo' },
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'operatorName',
            keyWord: '',
            status: 1,
            dateRange: []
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

    search = (e, data) => {
        // 收集参数，调用上层
        const { keyWord, key, dateRange, status } = { ...this.state, ...data };
        this.props.query({
            [key]: keyWord,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
            status,
        });
    }


    reset = () => {
        const { keyWord, key, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            key: 'operatorName',
            keyWord: '',
            status: 1,
            dateRange: ['', '']
        });
        this.props.query({
            [key]: '',
            startTime: '',
            endTime: '',
            status: '1'
        });
    }
    changeRadio = e => {
        this.setState({ status: e.target.value });
        this.search(null, { status: e.target.value });
    }

    render() {
        const { key, keyWord, dateRange } = this.state;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    <DateRange
                        defaultRange={[7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.rd}>
                    <h3 style={styles.head}>分润账单列表</h3>
                    <div style={styles.tab}>
                        <RadioGroup value={this.state.status} onChange={this.changeRadio}>
                            <RadioButton value={1}>待审核</RadioButton>
                            <RadioButton value={2}>待分润</RadioButton>
                            <RadioButton value={4}>分润成功</RadioButton>
                        </RadioGroup>
                    </div>

                </div>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
