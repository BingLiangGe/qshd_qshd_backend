/**
 * Created by C:\Users\CH_Wang on 2018/11/13.
 */

import React, { Component } from 'react';
import { Button } from 'antd';
import DateRange, { dayToMoment } from "../../components/dateRange";
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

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
    }
};

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            dateRange: dayToMoment(0),
            isSearch: undefined,
            mac: this.props.recordDay.mac,
            id: this.props.recordDay.id,
        };
    }

    getQueryData(reload) {
        const { isSearch, startTime, endTime, mac, id } = this.state;
        return {
            startTime: startTime,
            endTime: endTime,
            mac: mac,
            isSearch: isSearch,
            id: id,
        };
    }
    export = () => {
        const { isSearch, startTime, endTime, mac, id } = this.state;
        if (isSearch == undefined) {
            return {
                mac: this.props.recordDay.mac,
                id: this.props.recordDay.id,
            }
        } else {
            return {
                startTime: startTime,
                endTime: endTime,
                isSearch: isSearch,
                mac: this.props.recordDay.mac,
                id: this.props.recordDay.id,
            }
        }

    }

    search = (reload) => {
        const { dateRange } = this.state;
        this.setState({
            isSearch: 1,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD') : '',
            mac: this.props.recordDay.mac,
            id: this.props.recordDay.id,
            random: reload === 1 ? Math.random() : undefined,

        }, this.search)
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            startTime: undefined,
            endTime: undefined,
            isSearch: undefined,
            mac: this.props.recordDay.mac,
            id: this.props.recordDay.id,
            dateRange: dayToMoment(0),
        }, this.search);
    }
    //
    // export = () =>{
    //   this.setState({
    //     startTime: undefined,
    //     endTime: undefined,
    //     isSearch: undefined,
    //     mac:this.props.recordDay.mac,
    //     id:this.props.recordDay.id,
    //     dateRange: dayToMoment(1),
    //   }, this.search);
    // }

    render() {
        const { dateRange } = this.state;
        const { keys, exportTitle, recordDay: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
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
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.export()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />
                </div>
            </div>
        );
    }
}

export default IndexFilter;
