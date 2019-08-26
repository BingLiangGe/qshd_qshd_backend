import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Row, Col, Radio } from 'antd';
import Pc from '../../components/permissionControl';
import { api as apiPaths } from '../../services/deposit';
import { columns } from './depositList';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;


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
            key: blwOptions[0].value,
            keyValue: '',
            status: '1',
            dateRange: []
        };
    }

    // componentWillMount() {
    //     this.search();
    // }

    // keyChange = key => {
    //     this.setState({ key, keyValue: "" });
    // }

    // keyValueChange = e => {
    //     this.setState({ keyValue: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    // }

    // dateChange = dateRange => {
    //     this.setState({ dateRange });
    // }

    // getQueryData = () => {
    //     const { key, keyValue, dateRange, status } = this.state;
    //     return {
    //         status,
    //         [key]: keyValue !== '' ? keyValue : undefined,
    //         begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
    //         end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
    //     };
    // }

    // search = () => {
    //     const { query } = this.props;
    //     query(this.getQueryData());
    // }

    refund = () => {
        const { refund } = this.props;
        refund();
    }
    lose = () => {
        const { lose } = this.props
        lose();
    }

    // reset = () => {
    //     this.setState({
    //         key: blwOptions[0].value,
    //         status: '1',
    //     }, this.search);
    // }

    render() {
        const { key, status } = this.state;
        const { exportTitle, tableDisplay, keys } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options: blwOptions,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        resetCallBack: () => { this.setState({ status: '1' }) },
                        beginParamName: "begin",
                        endParamName: "end"
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    otherParams={{ status }}
                />
                <Row type="flex" justify="space-between">
                    <Col style={{ marginBottom: "1em" }}>
                        <Pc url={apiPaths.queryDepositList}>
                            <RadioGroup value={status} onChange={v => this.setState({ status: v.target.value }, () => { this.fillterComponentRef.search(1) })}>
                                <RadioButton value="1">已缴纳</RadioButton>
                                <RadioButton value="2">已退还</RadioButton>
                                <RadioButton value="3">已丢失</RadioButton>
                                <RadioButton value="4">退款失败</RadioButton>
                            </RadioGroup>
                        </Pc>
                    </Col>
                    <Col>
                        <Pc url={apiPaths.refund}>
                            <Button onClick={this.refund} icon="pay-circle-o" className="opt-but" >退款</Button>
                        </Pc>
                        {/*<Button type="primary" onClick={this.lose} icon="pay-circle-o" className="opt-but" >丢失</Button>*/}
                    </Col>
                </Row>
            </div>
        );
    }
}

Filter.propTypes = {
    query: PropTypes.func.isRequired // 搜索点击事件
};

export default Filter;
