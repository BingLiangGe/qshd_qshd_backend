import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Input, Select, Radio } from 'antd';
import DateRange, { dayToMoment } from '../../components/dateRange';
import Pc, { isReleaseVersion, isBoliweiVersion } from '../../components/permissionControl';
import { api as apiPaths } from '../../services/deposit';
import Export from '../../components/export';
import { columns } from './depositList';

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

const blwOptions = [
    { name: '手机号', value: 'mobile' },
    { name: '押金单号', value: 'chargeOrderNo' },
    { name: '用户昵称', value: 'nickName' },
    { name: '用户ID', value: 'userId' }

];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            keyName: blwOptions[0].value,
            keyValue: '',
            status: '1',
            dateRange: []
        };
    }

    componentWillMount() {
        this.search();
    }

    keyNameChange = keyName => {
        this.setState({ keyName, keyValue: "" });
    }

    keyValueChange = e => {
        this.setState({ keyValue: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    changeRadio = e => {
        this.setState({ status: e.target.value }, this.search);
    }

    getQueryData = () => {
        const { keyName, keyValue, dateRange, status } = this.state;
        return {
            status,
            [keyName]: keyValue !== '' ? keyValue : undefined,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
        };
    }

    search = () => {
        const { query } = this.props;
        query(this.getQueryData());
    }

    refund = () => {
        const { refund } = this.props;
        refund();
    }
    lose = () => {
        const { lose } = this.props
        lose();
    }

    reset = () => {
        this.setState({
            keyName: blwOptions[0].value,
            keyValue: '',
            status: '1',
            dateRange: []
        }, this.search);
    }

    render() {
        const { keyName, keyValue, dateRange } = this.state;
        const { exportTitle } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={keyName} onChange={this.keyNameChange}>
                        {blwOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyValue} onChange={this.keyValueChange} />
                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        value={dateRange}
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
                <div style={styles.rd}>
                    <Pc url={apiPaths.queryDepositList}>
                        <RadioGroup value={this.state.status} onChange={this.changeRadio}>
                            <RadioButton value="1">已缴纳</RadioButton>
                            <RadioButton value="2">已退还</RadioButton>
                            <RadioButton value="3">已清零</RadioButton>
                        </RadioGroup>
                    </Pc>
                    <div style={styles.s}>
                        <Pc url={apiPaths.queryDepositList}>
                            <Export
                                columns={columns}
                                title={exportTitle}
                                queryData={this.getQueryData()}
                            />
                        </Pc>
                        <Button onClick={this.refund} icon="pay-circle-o" className="opt-but" >退款</Button>
                        {/*<Button type="primary" onClick={this.lose} icon="pay-circle-o" className="opt-but" >丢失</Button>*/}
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
