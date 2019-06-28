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
    filterTitle: {
        fontSize: "1.3em",
        color: "#666",
        fontWeight: "bold",
        textAlign: "center",
        height: "100px",
        marginBottom: "30px",
    },
    someTitle: {
        paddingBottom: "10px",
        fontSize: "1.4em",
    },
};

export const options = [
    { name: '用户ID', value: 'userId' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
            dateRange: dayToMoment(0),
        };
    }

    getQueryData(reload) {
        const { key, keyWord, dateRange } = this.state;
        let argument = {
            [key]: keyWord,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
        if (reload === 2) argument.type = 1
        return argument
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
            key: 'userId',
            keyWord: undefined,
            dateRange: dayToMoment(0),
        }, () => this.search(2));
    }

    render() {
        const { key, keyWord, dateRange } = this.state;
        const { keys, exportTitle, stationMasterList: { tableDisplayDetail } } = this.props;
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
