import React, { Component } from 'react';
import { Button, Input, Select, Modal, Radio, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import Pc from "../../components/permissionControl";
import DMSbatteryList, { api } from '../../services/DMSbatteryList';
import DateRange, { dayToMoment } from "../../components/dateRange";
import NewBarCodeScanning from "../../components/NewBarCodeScanning";

const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;
const { TextArea } = Input;

const { template } = DMSbatteryList

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '1em'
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
        padding: '10px',
        paddingTop: '10px',
        marginTop: "25px",
        paddingRight: '1em'
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px'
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
            keyWord: '',
            dateRange: dayToMoment(0),
            refundValue: "",
            refundSelectValue: "",
        };
    }

    getQueryData(reload) {
        const { key, keyWord } = this.state;
        const { DMSbatteryList: { activateStatus } } = this.props
        return {
            [key]: keyWord || undefined,
            random: reload === 1 ? Math.random() : undefined,
        };
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' });
    }

    changeRadio = e => {
        this.props.dispatch({
            type: "DMSbatteryList/set",
            payload: {
                activateStatus: e.target.value
            }
        })
        this.setState({ activateStatus: e.target.value }, this.search);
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

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        const { dateRange } = this.state;
        const { DMSbatteryList: { activateStatus } } = this.props
        data.isCancellation = activateStatus;
        if (!activateStatus) {
            data.showcancelTime = true
        } else {
            data.showcancelTime = false
        }
        data.startTime = dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : ''
        data.endTime = dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : ''
        this.props.query(data);
    }

    reset = () => {
        this.props.dispatch({
            type: "DMSbatteryList/set",
            payload: {
                activateStatus: true
            }
        })
        // 清理参数，调用上层
        this.setState({
            key: 'barCode',
            keyWord: '',
            activateStatus: true,
            dateRange: dayToMoment(0),
        }, this.search);
    }

    onCancel = (e) => {
        this.setState({ importVisible: false });
        if (e) this.search();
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
        const { key, keyWord, importVisible, dateRange, refundValue, refundSelectValue } = this.state;
        const { keys, exportTitle, dispatch, isAdmin, terminal, loading, DMSbatteryList } = this.props;
        const { modalVisible, activateStatus } = DMSbatteryList

        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder={key === 'location' ? '输入经纬度：latitude,longitude' : '输入关键字'} style={styles.input} value={keyWord} onChange={this.change} />

                    <div style={styles.dr}>
                        <DateRange
                            defaultRange={[1, 7, 30, 0]}
                            value={dateRange}
                            onChange={range => this.setState({ dateRange: range })}
                            style={{ display: 'inline' }}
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
                        <RadioGroup onChange={this.onChangeRefund} value={refundSelectValue}>
                            {
                                refundArr.map((item, index) => {
                                    return <Radio style={styles.radioStyle} value={index + 1}>{item}</Radio>
                                })
                            }
                            <Radio style={styles.radioStyle} value={4} >
                                其它:
          						{refundSelectValue === 4 ?
                                    <TextArea
                                        style={{ width: "300px", marginLeft: "10px" }}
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
