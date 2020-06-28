/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button, Modal, Radio, Input, message } from 'antd';
import { getColumns } from '../../../components/export';
//import { columns } from './../table';
import { connect } from 'dva';
import { api } from '../../../services/accountDetails';
import Pc from "../../../components/permissionControl";

const FormItem = Form.Item;

const styles = {
    addBtn: {
        height: "18px",
        padding: "0 15px",
    },
    addBtnContainer: {
        display: "inline-block",
        marginLeft: "10px",
        fontSize: "18px",
    },
    out: {
        marginBottom: '25px',
        paddingTop: '10px',
        border: '1px solid #eee',
        borderRadius: '6px',
    },
    head: {
        width: '100%',
        borderBottom: '1px solid #eee',
        paddingBottom: '10px',
        marginBottom: '25px',
    },
    tie: {
        display: 'inline-block',
        fontSize: '17px',
        paddingLeft: '20px'
    },
    rig: {
        float: 'right',
        marginRight: '20px'
    },
    span: {
        minHeight: '1em',
        display: 'inline-block'
    },
    textAlignLeft: {
        textAlign: "left"
    },
    textAlignRight: {
        textAlign: "right"
    },
};

const columns = [
    {
        title: '企业名称',
        dataIndex: 'companyName',
        key: 'companyName'
    },
    {
        title: '企业地址',
        key: 'address',
        dataIndex: 'address'
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime'
    },
    {
        title: '企业联系人',
        key: 'companyUsername',
        dataIndex: 'companyUsername'
    },
    {
        title: '联系人电话',
        key: 'companyMobile',
        dataIndex: 'companyMobile'
    },
    {
        title: '企业人数',
        key: 'usercount',
        dataIndex: 'usercount'
    },
    // {
    //     title: '账户总额',
    //     key: 'moneytotal',
    //     dataIndex: 'moneytotal'
    // },
    {
        title: '保证金',
        key: 'moneyfrozen',
        dataIndex: 'moneyfrozen'
    },
    {
        title: '余额',
        key: 'balance',
        dataIndex: 'balance'
    },
    {
        title: '不可退余额',
        key: 'irreversibleBalance',
        dataIndex: 'irreversibleBalance'
    },
    {
        title: '免押人数',
        key: 'userDepositcount',
        dataIndex: 'userDepositcount',
        render: (text, record, index ) => {
            return record.userDepositcount + "/" + record.depositUserNum
        }
    },
    {
        title: '延押人数',
        key: 'delayPeopleNum',
        dataIndex: 'delayPeopleNum',
        render: (text, record, index ) => {
            return record.delayPeopleNum + "/" + record.usedDelayPeopleNum
        }
    },
    {
        title: '单次扣除保证金金额',
        key: 'loseDeduction',
        dataIndex: 'loseDeduction'
    },
    // {
    //     title: '单次扣除保证金金额(4818电池)',
    //     key: 'depositLoseOneEight',
    //     dataIndex: 'depositLoseOneEight'
    // },
    // {
    //     title: '单次扣除保证金金额(4814电池)',
    //     key: 'depositLoseOneFour',
    //     dataIndex: 'depositLoseOneFour'
    // },

]

const itemCol = {
    labelCol: { span: 24 },
    wrapperCol: { span: 16 }
};

@connect(({ app }) => ({ user: app.user }))
class BaseForm extends Component {

    constructor(props) {
        super(props);
        this.state = {
            modalVal: '',
            visibleModal: 0,
            confirmLoading: false,
            discountType: 1,
        }
    }


    showModal = (type) => {
        const { detailData } = this.props
        this.setState({
            visibleModal: type,
            modalVal: 0
        });
    }

    handleOk = () => {
        const { visibleModal, modalVal, discountType } = this.state
        const { dispatch, agentId } = this.props
        // if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/.test(modalVal)) {
        //     message.warning("格式要求: 只能输入大于0的正整数或者两位小数")
        //     return
        // }
        new Promise(resolve => {
            dispatch({
                type: "accountDetails/addMoney",
                payload: {
                    "companyId": agentId,
                    "fee": modalVal,
                    "type": visibleModal,
                    discountType
                },
                resolve
            })
        }).then(res => {
            if (res === 1) {
                this.handleCancel()
            }
        })
    }

    handleCancel = () => {
        this.setState({
            visibleModal: 0,
        });
    }

    testInputVal = (e) => {
        this.setState({ modalVal: e.target.value })
    }

    onChangeDiscountType = e => {
        this.setState({
            discountType: e.target.value,
        });
    };

    renderItem = (c) => {
        const { detailData, loading } = this.props;
        console.log(detailData)
        const { visibleModal, modalVal, discountType } = this.state;
        return c.dataIndex === 'delayPeopleNum' && detailData.delayDeposit === 0 ? null : (

            <Col span={7} offset={1} key={c.key}>
                <FormItem label={
                    <div><span>{c.title}</span>{c.dataIndex === "moneyfrozen" || c.dataIndex === "balance" || c.dataIndex === "irreversibleBalance" ?
                        <div style={styles.addBtnContainer}>
                            <Pc url={api.addMoney}>
                                <Button type="primary" icon="plus" style={styles.addBtn} onClick={() => this.showModal(c.dataIndex === "moneyfrozen" ? 2 : c.dataIndex === "irreversibleBalance" ? 3 : 1)}></Button>
                            </Pc>
                            {
                                visibleModal ? <Modal
                                    title={`增加${visibleModal === 1 ? "余额" : visibleModal === 2 ? "保证金" : "不可退余额"}`}
                                    visible={visibleModal}
                                    onOk={this.handleOk}
                                    confirmLoading={loading.effects[`accountDetails/addMoney`]}
                                    onCancel={this.handleCancel}
                                    centered={true}
                                    width="300px"
                                >
                                    <div style={{ "textAlign": "center" }}>
                                        <Row style={{ marginBottom: "15px" }}>
                                            <Col span={6} style={styles.textAlignRight}>操作企业: </Col>
                                            <Col span={14} offset={1} style={styles.textAlignLeft}>
                                                {detailData.companyName}
                                            </Col>
                                        </Row>
                                        {
                                            visibleModal === 3 ?
                                                <Row style={{ marginBottom: "15px" }}>
                                                    <Col span={6} style={styles.textAlignRight}>操作类型: </Col>
                                                    <Col span={14} offset={1} style={styles.textAlignLeft}>
                                                        <Radio.Group
                                                            onChange={this.onChangeDiscountType}
                                                            value={discountType}
                                                        >
                                                            <Radio value={1}>不可退余额充值(优惠)</Radio>
                                                            <Radio value={2}>不可退余额充值</Radio>
                                                        </Radio.Group>
                                                    </Col>
                                                </Row>
                                                :
                                                <Row style={{ marginBottom: "15px" }}>
                                                    <Col span={6} style={styles.textAlignRight}>操作类型: </Col>
                                                    <Col span={14} offset={1} style={styles.textAlignLeft}>
                                                        {`${visibleModal === 1 ? "余额" : "保证金"}充值`}
                                                    </Col>
                                                </Row>
                                        }
                                        <Row style={{ marginBottom: "15px" }}>
                                            <Col span={6} style={styles.textAlignRight}>金额: </Col>
                                            <Col span={14} offset={1} style={styles.textAlignLeft}>
                                                <Input min={0} disabled={loading.effects[`accountDetails/addMoney`]} value={modalVal}
                                                    onChange={v => this.testInputVal(v)} />
                                            </Col>
                                        </Row>
                                        {
                                            visibleModal === 3 && discountType === 1 && <p style={{ color: "#999", fontSize: "10px" }}>优惠: 单次充值每满10000元赠送500元</p>
                                        }
                                    </div>
                                </Modal>
                                    : null
                            }
                        </div>
                        : null}</div>
                } {...itemCol}>
                    <span style={styles.span}>
                        {c.render ? c.render(detailData[c.dataIndex], detailData) : (detailData[c.dataIndex] || null)}
                        {/* {detailData ? detailData[c.dataIndex] : null} */}
                        {/*{c.render ? c.render(detailData[c.dataIndex], detailData) :*/}
                        {/*c.dataIndex === 'bindMobile' ? (detailData.mobile ? '是' : '否') :*/}
                        {/*detailData[c.dataIndex === 'openid' ? 'openId' : c.dataIndex]*/}
                        {/*}*/}
                    </span>
                </FormItem>
            </Col>
        );
    }

    render() {
        const { display } = this.props;

        const newColumns = getColumns(columns, display);

        return (
            <div style={styles.out}>
                <div style={styles.head}>
                    <h3 style={styles.tie}>用户详情</h3>
                    <div style={styles.rig}>
                        <Link to="/accountDetails"><Button>返回列表</Button></Link>
                    </div>
                </div>
                <Row>
                    {newColumns.map(this.renderItem)}
                </Row>
            </div>
        );
    }
}

BaseForm.propTypes = {

};

export default BaseForm;
