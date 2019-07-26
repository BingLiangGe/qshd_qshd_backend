
import React, { Component } from 'react';
import { Button, Input, Modal, Select, message } from 'antd';
import DateRange from '../../components/dateRange';
import Export from '../../components/export';
import { api } from '../../services/miniAppAannouncement';
import { columns } from './table';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { browserHistory } from 'dva/router';
import { config } from '../../configs';
import AddModal from "./addModal";
import FilterBottons from "@/components/FilterBottons"
const { prefix } = config

export const styles = {
    main: {
        margin: '1em 0'
    },
    topBtn: {
        textAlign: "right",
        padding: "25px 0 10px",
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select1: {
        width: '10em'
    },
    select: {
        width: '10em',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc',
        marginRight: '10px'
    },
    select3: {
        width: '10em',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px',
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
    selectItem: {
        display: 'inline-block',
        marginLeft: "10px",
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
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: '10px',
        paddingTop: '20px',
        display: 'inline-block'
    }
};


export const options = [
    { name: '公告标题', value: 'title' },
    { name: '创建人', value: 'username' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '待发布', value: 3 },
    { name: '发布中', value: 1 },
    { name: '已失效', value: 2 },
    { name: '已过期', value: 4 },
    { name: '已下架', value: 5 },
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'title',
            key1: '',
            workStatusKey: '',
            keyWord: '',
            dateRange: [],
            agentFlag: true
        };
    }

    componentDidMount() {
        if (this.props.agentFlag != 10) {
            this.setState({
                agentFlag: this.props.agentFlag
            })
        }
    }


    getQueryData = () => {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord || undefined,
            stat: workStatusKey,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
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
        this.props.query(this.getQueryData());
    }


    reset = () => {
        const { keyWord, key1, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            keyWord: '',
            dateRange: ['', ''],
            workStatusKey: "",
        });
        this.props.query({
            currentPage: 1,
            pagesize: 20,
        });
    }

    register = () => {
        browserHistory.push("/login")
    }

    render() {
        const { key, keyWord, dateRange, workStatusKey } = this.state;
        const { keys, exportTitle, tableDisplay, dispatch, loading } = this.props;
        // const isRelease = isReleaseVersion(tableDisplay, apiPath.queryUser);
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select1} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input
                        placeholder={"输入关键字"}
                        style={styles.input}
                        value={keyWord}
                        onChange={this.change}
                    />
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.selectItem}>
                        <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.topBtn}>
                    <Pc url={api.addNotice}>
                        <AddModal dispatch={dispatch} ctrlType={1} loading={loading} />
                    </Pc>
                </div>

            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
