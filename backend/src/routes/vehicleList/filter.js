import React, { Component } from 'react';
import { Button, Input, Select, message, Radio } from 'antd';
import ImportPage from './importModal';
import DateRange from '../../components/dateRange';
import Export from '../../components/export';
import { columnsCar } from './table';



const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '3.7em'
    },
    select: {
        width: '10em'
    },
    widthLg: {
        width: '15em',
    },
    overflowLine1: {
        overflow: "hidden",
        height: "28px",

    },
    workWrap: {
        width: "100%",
        whiteSpace: "normal",
    },
    selectLeftBorder: {
        paddingLeft: '1em',
        borderRight: '1px solid #ccc',
        marginRight: '10px'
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
    fl: {
        float: 'left'
    },
    s: {
        float: 'right'
    },
    rd: {
        // float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px',
        display: "flex",
        alignItem: "middle",
    }
};

export const optionsCar = [
    { name: '车牌号', value: 'licensePlateNumber' },
    { name: '用户昵称', value: 'nickname' },
    { name: '电话号码', value: 'mobile' },
    { name: '车架号', value: 'frameNumber' },
];
export const optionsUser = [
    { name: '电话号码', value: 'mobile' },
    { name: '用户昵称', value: 'nickname' },
];


class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: this.props.status ? "mobile" : "licensePlateNumber",
            enterpriseId: '',
            keyWord: '',
            type: 1,//导入 1=车辆, 2=绑定信息
            dateRange: [],
            importVisible: false,
        };
    }

    getQueryData(reload) {
        const { key, keyWord, enterpriseId, dateRange } = this.state;
        return {
            [key]: keyWord || undefined,
            enterpriseId,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            random: reload === 1 ? Math.random() : undefined,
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

    workStatusKeyChange = key => {
        this.setState({ enterpriseId: key });
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: this.props.status ? "mobile" : "licensePlateNumber",
            enterpriseId: '',
            keyWord: '',
            type: 1,//导入 1=车辆, 2=绑定信息
            dateRange: [],
        }, this.search);
    }


    onCancel = (e) => {
        this.setState({ importVisible: false });
        if (e) this.search();
    }

    render() {
        const { key, enterpriseId, keyWord, importVisible, dateRange } = this.state;
        const { keys, exportTitle, tableDisplay, vehicleList: { list, tempDetail: { merchantMsg } }, status, dispatch } = this.props;
        const title = status ? (<div>车架号：{status || "---"}</div>) : "车辆列表"
        const options = status ? optionsUser : optionsCar
        const merchantMsgNew = merchantMsg || []
        let workStatus = [{ name: '所属商', value: '' }]
        merchantMsgNew.length && merchantMsgNew.forEach((item, index) => {
            workStatus.push({ name: item.name, value: item.id })
        })
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder='输入关键字' style={styles.input} value={keyWord} onChange={this.change} />
                    <span style={styles.selectLeftBorder}></span>
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    {status ? null : <div style={styles.dr}>
                        <Select style={{ ...styles.widthLg, ...styles.overflowLine1 }} value={enterpriseId} onChange={this.workStatusKeyChange}>
                            {workStatus.map(o => <Option value={o.value} title={o.name}>
                                <div style={styles.workWrap}>
                                    {o.name}
                                </div>
                            </Option>)}
                        </Select>
                    </div>}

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
                <div style={styles.rd}>
                    <div style={styles.fl}>{title}</div>
                    {status ? null : <div style={styles.s}>
                        <Button onClick={() => this.props.addMerchant(true)} style={styles.but} icon="plus">添加商户</Button>
                        <Button icon="upload" className="opt-but" style={styles.but} onClick={() => this.setState({ importVisible: true, type: 1 })}>导入车辆</Button>
                        <Button icon="upload" className="opt-but" style={styles.but} onClick={() => this.setState({ importVisible: true, type: 2 })}>导入绑定信息</Button>
                        <Export
                            columns={columnsCar}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            tableDisplay={tableDisplay}
                            ids={keys}
                        />
                    </div>}
                </div>
                <ImportPage visible={importVisible} pageType={this.state.type} onCancel={this.onCancel} dispatch={dispatch} />

            </div>
        );
    }
}

export default Filter;
