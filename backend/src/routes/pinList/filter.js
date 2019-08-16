import React, { Component } from 'react';
import { Button, Input, Select } from 'antd';
import DateRange from '../../components/dateRange';
import { connect } from 'dva';
import FilterBottons from "@/components/FilterBottons"
import { keyInputChange } from "@/utils/util"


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
        fontSize: '2em',
        paddingLeft: '15px',
        marginRight: '70px'
    },
    tab: {
        display: 'inline-block'
    }
};

const options = [
    { name: '用户id', value: 'userId' },
    { name: '用户呢称', value: 'userNickName' },
    { name: '站点', value: 'cabinetName' },
    { name: '电柜mac', value: 'cabinetMac' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
            keyWord: '',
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

    search = () => {
        // 收集参数，调用上层
        const { keyWord, key, dateRange } = this.state;
        this.props.query({
            [key]: keyWord || undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
        });
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'userId',
            keyWord: '',
            dateRange: []
        }, this.search);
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
                <div style={styles.rd}>
                    {/* <h3 style={styles.head}>PIN列表</h3> */}
                </div>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
