import React, { Component } from 'react';
import { Button, Input, Select, Modal, Radio, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import Pc from "../../components/permissionControl";
import DMSbatteryList, { api } from '../../services/DMSbatteryList';
import DateRange, { dayToMoment } from "../../components/dateRange";
import NewBarCodeScanning from "../../components/NewBarCodeScanning";
import FillterComponent from "@/components/pages/FillterComponent"

const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;
const { TextArea } = Input;

const { template } = DMSbatteryList

const styles = {
    rd: {
        padding: '10px',
        paddingTop: '10px',
        marginTop: "25px",
        paddingRight: '1em'
    },
    radioStyle: {
        display: 'block',
        height: '30px',
        lineHeight: '30px',
    }
};

export const options = [
    { name: '电池条码', value: 'barCode' },
    { name: '负责人', value: 'userName' },
];

export const activeItems = [
    { name: "正常", value: true },
    { name: "注销", value: false },
]

export const refundArr = ["报废", "丢失", "未知"]

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'barCode',
            refundValue: "",
            refundSelectValue: "",
        };
    }

    changeRadio = e => {
        this.props.dispatch({
            type: "DMSbatteryList/set",
            payload: {
                activateStatus: e.target.value
            }
        })
        this.setState({ activateStatus: e.target.value }, () => { this.search(1) });
    }

    initRadio = () => {
        this.props.dispatch({
            type: "DMSbatteryList/set",
            payload: {
                activateStatus: true
            }
        })
        this.setState({ activateStatus: true });
    }

    reset = () => {
        this.props.dispatch({
            type: "DMSbatteryList/set",
            payload: {
                activateStatus: true
            }
        })
    }

    search = (reload) => {
        this.fillterComponentRef && this.fillterComponentRef.search(reload)
    }

    refund = () => {
        const { refund } = this.props;
        refund();
    }

    handleOk = e => {
        const { refundValue, refundSelectValue } = this.state
        const { dispatch } = this.props
        if (!refundSelectValue) {
            message.warning("未选择任何注销原因")
            return
        }
        if (refundSelectValue === 4 && !refundValue) {
            message.warning("未输入任何内容")
            return
        }
        new Promise((resolve) => {
            dispatch({
                type: 'DMSbatteryList/setOff',
                payload: refundValue,
                resolve
            })
        }).then(res => {
            this.search(1)
        })

    }

    handleCancel = e => {
        const { dispatch } = this.props
        dispatch({
            type: 'DMSbatteryList/refund',
            payload: false
        })
    }

    onChangeRefund = (e) => {
        const tar = e.target.value
        this.setState({
            refundSelectValue: tar,
            refundValue: refundArr[tar],
        });
    }

    changeRefundValue = e => {
        this.setState({
            refundValue: e.target.value
        })
    }


    render() {
        const { key, refundValue, refundSelectValue } = this.state;
        const { keys, exportTitle, dispatch, isAdmin, terminal, loading, DMSbatteryList } = this.props;
        const { modalVisible, activateStatus } = DMSbatteryList
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options,
                        key,
                        placeholder: key === 'location' ? '输入经纬度：latitude,longitude' : '输入关键字'
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        resetCallBack: (state) => { this.reset() },
                        beginParamName: "startTime"
                    }}
                    otherParams={{ showcancelTime: !activateStatus, isCancellation: activateStatus }}
                />
                <div style={styles.rd} className="flex flex_justify_between">
                    {/* <Pc url={apiPaths.query}> */}
                    <RadioGroup value={activateStatus} onChange={this.changeRadio}>
                        {
                            activeItems.map((item, index) =>
                                // index === activeItems.length - 1 ?
                                // 	<RadioButton value={item.value} style={{ marginLeft: "300px", borderLeft: "1px solid #d9d9d9", borderRadius: "4px", }}>{item.name}</RadioButton>
                                // 	:
                                // 	index === activeItems.length - 2 ?
                                // 		<RadioButton value={item.value} style={{ borderRadius: "0 4px 4px 0" }}>{item.name}</RadioButton>
                                // 		:
                                <RadioButton value={item.value}>{item.name}</RadioButton>
                            )
                        }
                    </RadioGroup>
                    <div className="flex">
                        <div className="marginR10">
                            <NewBarCodeScanning
                                dispatch={dispatch}
                                loading={loading}
                                ctrlType={1}
                                dataObj={DMSbatteryList}
                                queryApi="DMSbatteryList/batchOff"
                                pageRequest={() => this.search(1)}
                                exportApi={template}
                            />
                        </div>
                        {
                            activateStatus &&
                            <div>
                                <Button onClick={this.refund} type="primary" icon="pay-circle-o" >注销</Button>
                            </div>
                        }

                    </div>
                </div>

                <Modal
                    title="请选择注销原因"
                    visible={modalVisible}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back1" onClick={this.handleCancel}>取消</Button>,
                        <Button key="submit" type="primary" loading={loading.effects["DMSbatteryList/setOff"]} onClick={this.handleOk}>注销</Button>
                    ]}
                >
                    <div>
                        <RadioGroup onChange={this.onChangeRefund} value={refundSelectValue} style={{ width: "100%" }}>
                            {
                                refundArr.map((item, index) => {
                                    return <Radio style={styles.radioStyle} value={index + 1}>{item}</Radio>
                                })
                            }
                            <Radio style={styles.radioStyle} value={4} >
                                其它:
          						{refundSelectValue === 4 ?
                                    <TextArea
                                        style={{ width: "60%", marginLeft: "10px" }}
                                        autosize={true}
                                        value={refundValue}
                                        onChange={this.changeRefundValue}
                                    />
                                    : null}
                            </Radio>
                        </RadioGroup>
                    </div>
                </Modal>
            </div >
        );
    }
}

export default Filter;
