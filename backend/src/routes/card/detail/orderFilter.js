import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Input, Select } from 'antd';
import DateRange from '../../../components/dateRange';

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
    { name: '订单号', value: 'orderNo' },
    { name: '用户昵称', value: 'userName' },
    { name: '设备Mac', value: 'deviceMac' },
    { name: '投放点', value: 'deviceLaunchArea' }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            keyName: options[0].value,
            keyValue: '',
            dateRange: []
        };
    }

    keyNameChange = keyName => {
        this.setState({ keyName });
    }

    keyValueChange = e => {
        this.setState({ keyValue: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    search = () => {
        const { query } = this.props;
        const { keyName, keyValue, dateRange } = { ...this.state };
        query({
            [keyName]: keyValue !== '' ? keyValue : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
        });
    }

    reset = () => {
        this.setState({
            keyName: options[0].value,
            keyValue: '',
            dateRange: []
        });
        const { query } = this.props;
        query();
    }

    render() {
        const { keyName, keyValue, dateRange } = this.state;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={keyName} onChange={this.keyNameChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyValue} onChange={this.keyValueChange} />
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.s}>
                        <Button
                            type="primary"
                            style={styles.but}

                            onClick={this.search}
                         icon="search" className="search"
                        >搜索</Button>
                        <Button onClick={this.reset} icon="sync">重置</Button>
                    </div>
                </div>
            </div>
        );
    }
}

Filter.propTypes = {
    query: PropTypes.func.isRequired // 搜索点击事件
};

export default Filter;
