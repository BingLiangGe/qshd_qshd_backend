/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Button, Input, Modal, Select, DatePicker, Radio } from 'antd';
import { defaultData } from '../../services/message';
import DateRange, { dayToMoment, dayToDateString } from '../../components/dateRange';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"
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
    { name: '标题', value: 'title' },
    { name: '内容', value: 'content' }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'title',
            keyWord: '',
            type: 1,
            dateRange: dayToMoment(0)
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
        const { keyWord, key, dateRange, type } = { ...this.state, ...data };
        this.props.query({
            [key]: keyWord,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
            ...defaultData.query.type,
            type,

        });
    }


    reset = () => {
        const { keyWord, key, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            key: 'title',
            keyWord: '',
            type: 1,
            dateRange: dayToMoment(0)
        });
        this.props.query({
            [key]: '',
            begin: '',
            end: '',
            type: 1,
            ...defaultData.query
        });
    }
    changeRadio = e => {
        this.setState({ type: e.target.value });
        this.search(null, { type: e.target.value });
    }

    render() {
        const { key, keyWord, dateRange, type } = this.state;
        const { exportTitle } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    <DateRange
                        defaultRange={[7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.rd}>
                    <h3 style={styles.head}>消息列表</h3>
                    <div style={styles.tab}>
                        <RadioGroup value={type} onChange={this.changeRadio}>
                            <RadioButton value={1}>收件箱</RadioButton>
                            <RadioButton value={2}>已发送</RadioButton>
                        </RadioGroup>
                    </div>
                    <div style={styles.bv}>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            mode="customize"
                        />
                        {
                            type === 2 ? (
                                <Link to="/messageList/add">
                                    <Button
                                        style={styles.but}
                                        icon="plus"
                                        className="opt-but"
                                    >
                                        添加
									</Button>
                                </Link>
                            ) : null
                        }
                    </div>
                </div>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
