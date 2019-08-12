/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Row, Col } from 'antd';
import Export from '../../components/export';
import { columns } from './detailTable';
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
    },
};

export const options = [
    { name: '用户名称', value: 'name' },
];

export const typeOptions = [
    { name: "操作类型", value: "" },
    { name: "老用户余额统计", value: 0 },
    { name: "企业保证金统计", value: 1 },
    { name: "站长用户统计", value: 2 },
    { name: "自费月租", value: 3 },
    { name: "企业代缴月租", value: 4 },
    { name: "企业余额统计", value: 5 },
    { name: "保证金充值", value: 6 },
    { name: "站长拉新返利", value: 7 },
    { name: "企业押金扣除", value: 8 },
    { name: "用户押金扣除", value: 9 },
    { name: "用户月租扣除", value: 10 },
    { name: "月租退款", value: 11 },
    { name: "押金退款", value: 12 },
    { name: "站长提现", value: 13 },
    { name: "客服方法优惠券", value: 14 },
    { name: "美团返惠抵扣", value: 15 },
    { name: "老带新优惠券", value: 16 },
    { name: "逾期每日押金扣除", value: 17 },
    { name: "找回扣除月卡撤销", value: 18 },
    { name: "找回逾期扣款", value: 19 },
]

export const feeTypeOptions = [
    { name: "资金类型", value: "" },
    { name: "现金", value: 0 },
    { name: "优惠券", value: 1 },
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
            typeOptionsKey: "",
            feeTypeOptionsKey: "",
        };
    }

    getQueryData(reload) {
        const { key, keyWord, typeOptionsKey, feeTypeOptionsKey } = this.state;
        return {
            [key]: keyWord,
            type: typeOptionsKey,
            feeType: feeTypeOptionsKey,
            random: reload === 1 ? Math.random() : undefined,
        };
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
            typeOptionsKey: "",
            feeTypeOptionsKey: "",
        }, this.search);
    }

    render() {
        const { key, keyWord, typeOptionsKey, feeTypeOptionsKey } = this.state;
        const { keys, exportTitle, monthlyAccount: { tableDisplayDetail } } = this.props;
        return (
            <div style={styles.main}>
                <div style={{ ...styles.searchBox, textAlign: "right", marginBottom: "20px" }}>
                    <Button onClick={() => window.history.back()}>返回列表</Button>
                </div>
                <div style={styles.searchBox}>

                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({
                        keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "")
                    })} />

                    <div style={styles.dr}>
                        <Select style={styles.select} value={feeTypeOptionsKey} onChange={v => this.setState({ feeTypeOptionsKey: v })}>
                            {feeTypeOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

                    <div style={styles.dr}>
                        <Select style={styles.select} value={typeOptionsKey} onChange={v => this.setState({ typeOptionsKey: v })}>
                            {typeOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.s}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                    // ids={123}
                    />
                </div>
            </div>
        );
    }
}

export default IndexFilter;
