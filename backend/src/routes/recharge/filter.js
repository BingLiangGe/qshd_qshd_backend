/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Button, Input, Modal, Select, DatePicker, Radio } from 'antd';
import { defaultData } from '../../services/recharge';
import moment from 'moment';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FilterBottons from "@/components/FilterBottons"
import { keyInputChange } from "@/utils/util"

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '6px'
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
        fontSize: '2em',
        paddingLeft: '15px',
        marginRight: '70px'
    },
    tab: {
        display: 'inline-block'
    }
};

const options = [
    { name: '充值单号', value: 'chargeNo' },
    { name: '用户昵称', value: 'nickName' },
    { name: '用户ID', value: 'userId' }
];

const defaultState = {
    key: 'chargeNo',
    keyWord: '',
    dateRange: []
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = { ...defaultState };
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

    search = (reload) => {
        // 收集参数，调用上层
        const { keyWord, key, dateRange } = { ...this.state };
        this.props.query({
            [key]: keyWord,
            random: reload === 1 ? Math.random() : undefined,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : ''
        });
    }


    reset = () => {
        this.setState({ ...defaultState }, this.search);
    }

    render() {
        const { key, keyWord, dateRange } = this.state;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={(e) => { this.setState({ keyWord: keyInputChange(e, { int: this.state.key === "userId" }) }) }} />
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
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
