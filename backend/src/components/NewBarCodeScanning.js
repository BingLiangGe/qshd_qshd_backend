/**
 * create time: 17/6/2019
 * author: Peng
 */

import React, { Component } from 'react';
import { Button, Input, Modal, Row, Col, Form, message, Icon, Spin, Radio, Select } from 'antd';
import ImportPage from './importBatteryModal';
import { createXLSX } from "../components/createXLSX"
import _ from 'lodash';
const FormItem = Form.Item;

const styles = {
    marginBottom: {
        height: "70px",
        overflow: "hidden",
        margin: 0,
    },
    input: {
        marginBottom: '10px',
    },
    fl: {
        float: "left",
    },
    flexColumn: {
        display: "flex",
    },
    mLeft20: {
        marginLeft: "20px",
        verticalAlign: "text-top",
        fontSize: ".9em",
    },
    mLeft10: {
        marginLeft: "10px",
    },
    red: {
        color: "red",
    },
    green: {
        color: "green",
    },
    gray: {
        color: "gray",
    },
    planCss: {
        float: "left",
        color: "#999",
        marginLeft: "20px",
        height: "28px",
        lineHeight: "28px"
    }
}
const formItemLayout = {
    style: styles.input
};

let code = '';
let lastTime,
    nextTime,
    lastCode,
    nextCode;

/**
*ctrlType, //1=批量注销
*
* @returns
* @memberof Sample
*/
class Sample extends Component {
    constructor(props) {
        super(props);
        this.state = {
            keyWord: [//{status: (0=上传中, 1=上传成功, 2=上传失败, 3=手动添加, 4=重复条码)}
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
                // { status: 0, value: "11http://weixin.qq.com/q/sEOsv4DloITZDnO_6G8z" },
            ],//输入数据
            // loading: false,
            visible: false,
            importVisible: false,
            showInputType: 0, //0=总数, 1=成功, 2=失败, 3=未提交
            planValue: "",//关联计划值
            newBatchStr: "", //批次字符串
            newBatchArr: [], //批次数组
            atualNum: 0,//出库总数或者出库条码
            batchBarcodes: [],//批次出库条码
            downloaded: false,//批次出库条码
        }
    }

    // componentDidMount() {
    //     window.addEventListener('keypress', this.scanWrapper, false);
    // }

    // componentWillUnmount() {
    //     window.removeEventListener('keypress', this.scanWrapper, false);
    // }

    componentWillReceiveProps(nextProps) {
        const { dataObj, selectedRowKeys, ctrlType, batch } = nextProps
        const { keyWord } = this.state
        let barCodes = []
        if (dataObj && dataObj.barCodes) {
            barCodes = dataObj.barCodes
        }
        if (nextProps.value && !_.isEqual(dataObj.barCodes, keyWord)) {
            this.setValue(nextProps.value);
        }
        if (keyWord.length && barCodes.length) {
            let xlsxArr = []
            for (let r = 0; r < keyWord.length; r++) {
                for (let i = 0; i < barCodes.length; i++) {
                    if (barCodes.length && keyWord[r].value === barCodes[i].barCode && keyWord[r].status !== 4) {
                        if (barCodes[i].result) {
                            if (keyWord[r].status !== 4) {
                                keyWord[r].status = 1
                            }
                        } else {
                            keyWord[r].status = 2
                            if (ctrlType === 1) { // 这里是判断是否需要下载失败的数据
                                xlsxArr.push({ "电池条码": keyWord[r].value, "注销原因": keyWord[r].reasons })
                            }
                        }

                        if (keyWord[r].status !== 4) {
                            keyWord[r].failDesc = barCodes[i].failDesc
                        } else {
                            keyWord[r].failDesc = "重复条码"
                        }
                    }

                }
            }
            if (!this.state.downloaded) {
                this.setState({ downloaded: true }, () => {
                    xlsxArr.length && createXLSX({ xlsxArr, outputName: "电池注销失败" })
                })
            }
            this.setState({ keyWord });

        }

    }

    componentDidUpdate(prevProps, prevState) {
        if (this.state.keyWord.length !== prevState.keyWord.length) {
            if (this._barCodeBox) {
                var timer = setTimeout(() => {
                    this._barCodeBox.scrollTop = this._barCodeBox.scrollHeight
                    clearTimeout(timer)
                }, 1)
            }

        }
    }


    scanEvent = (e, cb) => {
        nextCode = e.which;
        nextTime = new Date().getTime();
        let { keyWord } = this.state
        const index = e.target.id
        if (lastCode != null && lastTime != null && nextTime - lastTime <= 30) {
            if (index !== "") {
                const ETInput = this.refs["codeInput" + index].refs.input
                ETInput.value = ""
                ETInput.blur()
            }
            code += String.fromCharCode(lastCode);
            // if (!this.state.visible) {//弹窗未打开扫码触发弹窗
            //     this.showModal()
            // }
        } else if (lastCode != null && lastTime != null && nextTime - lastTime > 100) {
            code = '';
        }

        lastCode = nextCode;
        lastTime = nextTime;

        if (e.which === 13) {
            this.enterPress({ keyWord, index, cb })
        } else {
            if (keyWord[index]) {
                if (keyWord[index].value !== e.target.value) {
                    keyWord[index].value = e.target.value
                }
            }
            this.setState({
                keyWord
            })

        }
    }

    enterPress = ({ keyWord, index, cb }) => {
        if (!code && !keyWord[index].value.replace(/(^\s*)|(\s*$)/g, "")) {
            message.warning("未输入任何信息")
            return
        }
        if (keyWord.find((_, idx) => {
            if ((_.value === code) && code) {
                return true
            }
            if (!code) {
                return idx !== parseInt(index) && _.value === keyWord[index].value
            }
        })) {
            code = ""
            message.warning("当前输入框已存在相同条码的电池", 5)
            return
        }
        let manualInput = false
        if (!code && keyWord[index] && keyWord[index].value) {
            code = keyWord[index].value
            manualInput = true
        }

        code && cb({ code, manualInput });
        code = '';
    }

    scanWrapper = e => {
        this.scanEvent(e, this.codeCallBack);
    }

    codeCallBack = ({ code, manualInput = undefined }) => {
        // const { ctrlType } = this.props
        const { keyWord, planValue } = this.state

        let flag = true
        // if (!manualInput && !planValue && ctrlType === 4) {
        //     flag = false
        // }
        let newCode = { status: flag ? 0 : 3, value: code }
        if (code) {
            if (!/^[A-Za-z0-9]{15,30}$/.test(code)) {
                code = ""
                message.warning("电池条码格式只能是15-30位数字或英文字母")
                newCode.failDesc = "电池条码格式只能是15-30位数字或英文字母"
                newCode.status = 4
                this.setState({
                    keyWord: manualInput ? keyWord : [...keyWord, ...[newCode]]
                })
                return
            }
        }
        this.setState({
            keyWord: manualInput ? keyWord : [...keyWord, ...[newCode]]
        }, () => {
            code = code.replace(/(^\s*)|(\s*$)/g, "")
            this.requestMsg([code])
        })
    }

    requestMsg = codeArg => {
        const { dispatch, queryApi, ctrlType } = this.props
        if (ctrlType === 1) {
            this.setState({ downloaded: false })
        }
        dispatch({
            type: queryApi,
            payload:
                ctrlType === 1 ? codeArg :
                    {
                        braCodes: codeArg,
                    }
        })
    }

    manualAddition = ({ ExcelMsg }) => {
        const { keyWord } = this.state
        const newCode = ExcelMsg || [{ status: 3, value: "" }]
        newCode.forEach(Fitem => {
            keyWord.forEach(Iitem => {
                if (Fitem.value && Fitem.value === Iitem.value) {
                    Fitem.status = 4
                    Fitem.failDesc = "重复条码"
                }
            })
        })
        this.setState({
            keyWord: [...this.state.keyWord, ...newCode]
        })
        this.onCancelImportModal()
    }

    putExcelMsg = ({ ExcelArr = [], newSheet }) => {

        const { ctrlType } = this.props
        let data = []
        for (let i = 0; i < ExcelArr.length; i++) {
            data.push({ value: ExcelArr[i][newSheet["A1"].v].replace(/(^\s*)|(\s*$)/g, ""), status: 3 })
            if (ctrlType === 1) {
                data[i] = { ...data[i], ...{ reasons: ExcelArr[i][newSheet["B1"].v].replace(/(^\s*)|(\s*$)/g, "") } }
            }
        }
        this.manualAddition({ ExcelMsg: data })
    }

    showModal = () => {
        const { ctrlType } = this.props
        ctrlType !== 1 && window.addEventListener('keypress', this.scanWrapper, false);
        this.setState({
            visible: true,
            keyWord: [],
        });
    }

    handleOk = () => {
        this.setState({ loading: true });
        setTimeout(() => {
            this.setState({ loading: false, visible: false });
        }, 3000);
    }

    handleCancel = () => {
        const { dispatch, loading, initRadio, queryApi, pageApi, pageRequest } = this.props
        if (!!loading.effects[queryApi]) return
        this.setState({ visible: false, showInputType: 0, });
        window.removeEventListener('keypress', this.scanWrapper, false);
        setTimeout(() => {
            this.handleClear()
        }, 2)
        initRadio && initRadio()
        if (pageRequest) {
            pageRequest()
        } else if (pageApi) {
            dispatch({
                type: pageApi,
                payload: {}
            })
        }
    }

    handleClear = () => {
        this.setState({
            keyWord: []
        })
    }

    changeInput = e => {
        const index = e.target.id
        let { keyWord } = this.state
        if (keyWord[index].value !== e.target.value) {
            keyWord[index].value = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
            keyWord[index].status = 3
            this.setState({
                keyWord
            })
        }

    }

    submitMsg = (index) => {
        let { keyWord } = this.state
        this.enterPress({ keyWord, index, cb: this.codeCallBack })
    }

    submitAll = () => {
        const { keyWord } = this.state
        const { ctrlType } = this.props
        let codeArr = []
        keyWord.forEach(item => {
            if (item.status !== 1 && item.status !== 4) {
                if (ctrlType === 1 ? codeArr.find(_ => _.barCode === item.value) : codeArr.find(_ => _ === item.value)) {
                    // item.value = ""
                    item.failDesc = "重复条码"
                    item.status = 4
                }
                else if (item.value) {
                    if (!/^[A-Za-z0-9]{15,30}$/.test(item.value)) {
                        item.failDesc = "电池条码格式只能是15-30位数字或英文字母"
                        item.status = 4
                    } else {
                        if (ctrlType === 1) {
                            codeArr.push({ barCode: item.value, reasons: item.reasons, isCancellation: false }) // isCancellation false=注销 true=不注销
                        } else {
                            codeArr.push(item.value)
                        }
                    }
                }

            }
        })
        this.setState({ keyWord })
        if (codeArr.length) {
            this.requestMsg(codeArr)
        } else {
            message.warning("需要提交的数据为空")
        }

    }

    onCancelImportModal = (e) => {
        this.setState({ importVisible: false });
        // if (e) this.search();
    }

    changeShowInput = e => {
        this.setState({
            showInputType: e.target.value
        })
    }

    render() {

        let { keyWord, visible, importVisible, showInputType, planValue, newBatchStr, atualNum } = this.state
        const { ctrlType, dispatch, loading, dataObj, queryApi, exportApi } = this.props

        let planList = []
        if (dataObj && dataObj.planList) {
            planList = dataObj.planList
        }
        const titleName =
            ctrlType === 1 ? "批量注销" :
                ""
        const NoMsg = <p style={{ textAlign: "center", color: "#999" }}>-当前状态下没有数据-</p>
        const isQuerying = !!loading.effects[queryApi]
        let successCounts = 0
        let errorCounts = 0
        let emptyCounts = 0
        let isShowCounts = 0
        keyWord.forEach(item => {
            if (item.status === 1) {
                successCounts++
            } else if (item.status === 2 || item.status === 4) {
                errorCounts++
            } else {
                emptyCounts++
            }
        })
        return (
            <div>
                <Button type="primary" onClick={(e) => { e.currentTarget.nodeName === "BUTTON" && this.showModal() }}>{
                    `${titleName}`
                }</Button>

                <Modal
                    width="600"
                    maskClosable={false}
                    keyboard={false}
                    visible={visible}
                    title={
                        <div className="flex">
                            <div>
                                <span>{titleName}</span>
                                {newBatchStr && <br />}
                                {newBatchStr && <span style={{ color: "#999", fontSize: "12px" }}>批次号: {newBatchStr}</span>}
                            </div>
                            <Radio.Group value={showInputType} onChange={this.changeShowInput} style={styles.mLeft20} disabled={isQuerying}>
                                <Radio.Button value={0}>总数: {keyWord.length}</Radio.Button>
                                <Radio.Button value={1}>成功: {successCounts}</Radio.Button>
                                <Radio.Button value={2}>失败: {errorCounts}</Radio.Button>
                                <Radio.Button value={3}>未提交: {emptyCounts}</Radio.Button>
                            </Radio.Group>
                        </div>
                    }
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={
                        [
                            <Button key="back" onClick={this.handleClear} style={styles.fl} disabled={isQuerying}>清空</Button>,
                            ctrlType !== 1 && <Button onClick={this.manualAddition} disabled={isQuerying}>手动添加</Button>,
                            <Button type="primary" onClick={this.submitAll} disabled={isQuerying}>全部提交</Button>,
                        ]
                    }
                >
                    <Spin spinning={isQuerying}>
                        <div style={{ maxHeight: "400px", overflow: "hidden", overflowY: "auto" }} ref={barCodeBox => this._barCodeBox = barCodeBox}>
                            {
                                keyWord.length > 0 ? null :
                                    <div>
                                        {
                                            ctrlType === 1 ?
                                                <p style={{ textAlign: "center", color: "#999" }}>-请导入需要注销的电池条码-</p>
                                                :
                                                <p style={{ textAlign: "center", color: "#999" }}>-请使用扫码枪或者手动输入电池条码-</p>
                                        }
                                        <p style={{ textAlign: "center", color: "#999", marginTop: "15px" }}>
                                            <Button icon="upload" className="opt-but" style={styles.but} onClick={() => this.setState({ importVisible: true, type: 1 })} disabled={isQuerying}>导入{titleName}</Button>
                                        </p>
                                    </div>
                            }
                            <Form layout="horizontal">
                                <Row gutter={16}>
                                    {
                                        keyWord.map((item, index) => {
                                            const isShow = showInputType === 0 ||
                                                (showInputType === 1 && item.status === 1) ||
                                                (showInputType === 2 && (item.status === 2 || item.status === 4)) ||
                                                (showInputType === 3 && item.status === 3)
                                            if (isShow) {
                                                isShowCounts++
                                            }
                                            return (
                                                isShow ?
                                                    <Col span={12} style={styles.marginBottom}>
                                                        <FormItem
                                                            hasFeedback
                                                            {...formItemLayout}
                                                            help={item.status === 1 ? (item.failDesc ? item.failDesc + ": " : `${titleName}成功: `) + item.value
                                                                : item.status === 2 || item.status === 4 ? (item.failDesc || `${titleName}失败`)
                                                                    : item.status === 0 ? `${titleName}中...`
                                                                        : ""}
                                                            validateStatus={item.status === 1 ? 'success'
                                                                : item.status === 2 || item.status === 4 ? "error"
                                                                    : item.status === 0 ? "validating"
                                                                        : ""}
                                                        >
                                                            <Input
                                                                ref={"codeInput" + index}
                                                                placeholder={"请输入电池条码"}
                                                                disabled={ctrlType === 1 || item.status < 2}
                                                                value={item.value}
                                                                id={index}
                                                                onChange={this.changeInput}
                                                                suffix={
                                                                    item.status === 3 && ctrlType !== 1 ?
                                                                        <a onClick={() => this.submitMsg(index)} title="条码入库">
                                                                            <Icon type="upload" className="certain-category-icon" />
                                                                        </a>
                                                                        : null
                                                                }
                                                            />

                                                        </FormItem>
                                                    </Col>
                                                    : index === keyWord.length - 1 && !isShowCounts ? NoMsg : null
                                            )
                                        })
                                    }
                                </Row>
                            </Form>
                        </div>
                    </Spin>
                </Modal >

                {
                    importVisible && <ImportPage
                        visible={importVisible}
                        onCancel={this.onCancelImportModal}
                        dispatch={dispatch}
                        exportApi={exportApi}
                        putExcelMsg={this.putExcelMsg}
                        titleName={titleName}
                    />
                }

            </div >
        )
    }
}

export default Sample