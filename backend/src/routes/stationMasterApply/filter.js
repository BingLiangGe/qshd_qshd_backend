/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Row, Col } from 'antd';
import DateRange, { dayToMoment } from "../../components/dateRange";
import Export from '../../components/export';
import { columns } from './table';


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
    },
};

export const options = [
    { name: '站长姓名', value: 'name' },
];

export const workStatus = [
    { name: '审核状态', value: '' },
    { name: '待审核', value: 0 },
    { name: '已通过', value: 1 },
    { name: '已拒绝', value: 2 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
            dateRange: dayToMoment(0),
            workStatusKey: '',
        };
    }

    getQueryData(reload) {
        const { key, keyWord, dateRange, workStatusKey } = this.state;
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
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
            key: 'name',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: dayToMoment(0),
        }, this.search);
    }

    render() {
        const { key, keyWord, dateRange, workStatusKey } = this.state;
        const { keys, exportTitle, stationMasterApply: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({
                        keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "")
                    })} />

                    <div style={styles.dr}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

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
            </div>
        );
    }
}

export default IndexFilter;
