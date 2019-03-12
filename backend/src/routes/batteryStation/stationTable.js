/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Button, Form, Modal, Input, Spin, Popconfirm, Radio, Row, Col, message } from 'antd';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import { connect } from "dva";
import Pc from '../../components/permissionControl';
import { api } from '../../services/cardCoupons';
const FormItem = Form.Item;
const TextArea = Input.TextArea;
const RadioGroup = Radio.Group;

export const columns = [
    {
        title: '柜门编号',
        dataIndex: 'serial',
        key: 'serial',
    },
    {
        title: '柜门状态',
        dataIndex: 'status',
        render: v => !v ? '正常' : '故障',
        key: 'status'
    },
    {
        title: '是否有电池',
        dataIndex: 'isBatteryInside',
        render: v => v ? '是' : '否',
        key: 'isBatteryInside'
    },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode'
    },
    {
        title: '电池容量',
        dataIndex: 'power',
        key: 'power'
    },
    {
        title: '操作',
        dataIndex: 'ctrlType',
        key: 'ctrlType'
    },
];

const sty = {
    wrapper: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        padding: 20,
    },
    col: {
        flex: '0 0 33%',
        height: 60,
    },
    title: {
        color: '#108ee9',
    },
    text: {
        marginTop: 5,
    },
    textArea: {
        resize: 'none',
    },
    radioStyle: {
        display: 'block',
        height: '30px',
        lineHeight: '30px',
    },
    radioInput: {
        display: "flex",
        alignItems: "middle",
    },
    fullWidth: {
        width: "100%",
    }
};
@connect(({ batteryStation }) => ({ batteryStation }))
@Form.create()
@tableDecorator
class StationTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1,
            size: 20,
            reasonContent: "",
            stationSelectValue: "",
            stationValue: "",
        };
        this.queryApi = 'batteryStation/queryDoors';
        this.columns = columns.map(c => c.key === 'ctrlType' ? { ...c, render: this.renderOpt } : c)
    }
    onChanges = (record) => {
        const { dispatch } = this.props;
        this.setState({
            sno: record.cabinetSno,
            mac: record.mac,
            serial: record.serial,
            ctrlType: record.ctrlType,
        })
        dispatch({
            type: 'batteryStation/updateState',
            payload: {
                refundVisible: true,
                refundItem: record,
            }
        });
    };

    cancel = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'batteryStation/updateState',
            payload: {
                refundVisible: false,
            }
        });
    }

    openDoor = (record) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'batteryStation/openDoor',
            payload: {
                barCode: record.barCode,
                door: record.serial,
                sno: record.cabinetSno,
                ctrlType: 1
            }
        });
    }

    ok = () => {
        const { dispatch, form: { validateFieldsAndScroll }, batteryStation: { refundItem, reasonList } } = this.props;
        const { stationSelectValue, stationValue, ctrlType } = this.state
        console.log(stationSelectValue, stationValue)
        if (stationSelectValue === "") {
            message.warning(`未选择任何原因`)
            return
        }
        if (stationSelectValue === reasonList[ctrlType].length + 1) {
            if (!stationValue) {
                message.warning("未输入任何内容")
                return
            } else {
                validateFieldsAndScroll((err, values) => {
                    if (err) {
                        message.warning("最多只能输入200个字")
                        return;
                    }
                    this.setState({ reasonContent: values.reason })

                });
            }
        }
        dispatch({
            type: 'batteryStation/setCabinet',
            payload: {
                mac: refundItem.mac,
                sno: refundItem.cabinetSno,
                ctrlType: refundItem.ctrlType == 0 ? 1 : 0,
                doors: [
                    {
                        idx: refundItem.serial
                    }
                ],
                reason: stationValue,
                refundVisible: false,
            }
        });

    }

    onChangeRefund = (e) => {
        const { ctrlType } = this.state
        const { batteryStation: { reasonList } } = this.props
        const tar = e.target.value
        this.setState({
            stationSelectValue: tar,
            stationValue: reasonList[ctrlType][tar],
        });
    }

    renderOpt = (text, record) => (
        <div>
            <Button type="primary" onClick={val => this.onChanges(record)}>
                {record.ctrlType == 0 ? '禁用舱门' : '启用舱门'}
            </Button>
            {
                !record.isBatteryInside && record.ctrlType == 0 ?
                    <Pc url={api.openDoor}>
                        <Popconfirm title="确定要开启空仓吗?"
                            onConfirm={() => this.openDoor(record)} okText="确定" cancelText="取消">
                            <Button type="primary" style={{ marginLeft: "10px" }}>
                                开启空仓
            </Button>
                        </Popconfirm>
                    </Pc> : null
            }
        </div>

    )

    textAreaChange = (rule, value, callback) => {
        const { form: { setFieldsValue, getFieldsValue, setFields } } = this.props;
        value = value.replace(/(^\s*)|(\s*$)/g, "")
        if (value.length > 200) {
            value = value.substr(0, 200)
            callback("最多只能输入200个字")
        } else {
            callback()
        }
        this.setState({
            stationValue: value
        })
    }

    render() {
        const { batteryStation: { refundVisible, doorList, doorListPagination, reasonList }, form: { getFieldDecorator }, loading, ...props } = this.props;
        const { current, ctrlType, reasonContent, stationSelectValue, stationValue } = this.state;
        const reasonMsg = reasonList ? reasonList[ctrlType] : []
        console.log(reasonMsg);
        return (
            <div>
                {
                    loading.effects['batteryStation/setCabinet'] || loading.effects['batteryStation/openDoor']
                        ? <div style={{ position: "fixed", top: "0", left: "0", width: "100%", height: "100%", zIndex: "999999999999999" }}>
                            <Spin tip="请求中..." style={{ position: "fixed", top: "50%", left: "50%", zIndex: "9999999999999999" }}
                                spinning={loading.effects['batteryStation/setCabinet'] || loading.effects['batteryStation/openDoor']}
                                size="large" className="map_loading_icon"></Spin>
                        </div>
                        : null
                }
                <Table
                    dataSource={doorList}
                    columns={this.columns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: doorListPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="serial"
                />
                {
                    refundVisible ?
                        <Modal
                            title={`${ctrlType === 0 ? "禁用" : "启用"}原因`}
                            visible={refundVisible}
                            onCancel={this.cancel}
                            onOk={this.ok}
                            footer={[
                                <Button key="back" onClick={this.cancel}>取消</Button>,
                                <Button key="submit" type="primary" onClick={this.ok} loading={loading.effects["batteryStation/setCabinet"]}>确定</Button>,
                            ]}
                        >
                            <div style={sty.fullWidth}>
                                <RadioGroup onChange={this.onChangeRefund} value={stationSelectValue} style={sty.fullWidth}>
                                    {
                                        reasonMsg.map((item, index) => {
                                            return <Radio style={sty.radioStyle} value={index}>{item}</Radio>
                                        })
                                    }
                                    <Radio style={sty.radioStyle} value={reasonMsg.length + 1} >
                                        <span>其它: </span>
                                        <Row>
                                            {stationSelectValue === reasonMsg.length + 1 ?
                                                <Col>
                                                    <Form style={{ flex: '0 0 100%' }}>
                                                        <FormItem label="">
                                                            {getFieldDecorator('reason', {
                                                                initialValue: reasonContent || "",
                                                                rules: [
                                                                    { required: true, message: `请输入${ctrlType === 0 ? "禁用" : "启用"}原因`, whitespace: true },
                                                                    { validator: this.textAreaChange }

                                                                ]
                                                            })(
                                                                <div>
                                                                    <TextArea
                                                                        style={sty.textArea}
                                                                        rows={4}
                                                                        max={5}
                                                                    // onChange={this.textAreaChange}
                                                                    />
                                                                </div>
                                                            )}
                                                        </FormItem>
                                                    </Form>
                                                </Col>
                                                : null}
                                        </Row>

                                    </Radio>
                                </RadioGroup>
                            </div>
                            {/* <div style={sty.wrapper}> */}
                            {/*{recolumns.map(c => (*/}
                            {/*<div style={sty.col}>*/}
                            {/*<p style={sty.title}>{c.title}:</p>*/}
                            {/*<p style={sty.text}>{newItem[c.dataIndex]}</p>*/}
                            {/*</div>*/}
                            {/*))}*/}

                            {/* </div> */}
                        </Modal>
                        : null
                }

            </div>
        );
    }
}

StationTable.propTypes = {

};

export default StationTable;

